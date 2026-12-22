const express = require('express');
const Job = require('../models/Job');
const { JOB_STATUSES, JOB_TYPES } = require('../models/Job');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Every job route below requires a logged-in user.
router.use(protect);

function cleanText(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function parseDate(value, fieldName) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    const error = new Error(`${fieldName} must be a valid date.`);
    error.statusCode = 400;
    throw error;
  }
  return date;
}

// Only allow known fields from the request body. This prevents users from
// changing the owner (`user`) or other internal fields.
function buildJobData(body) {
  const company = cleanText(body.company, 120);
  const title = cleanText(body.title, 120);
  const status = body.status || 'Applied';
  const jobType = body.jobType || 'Full-time';

  if (!company) {
    const error = new Error('Company is required.');
    error.statusCode = 400;
    throw error;
  }

  if (!title) {
    const error = new Error('Job title is required.');
    error.statusCode = 400;
    throw error;
  }

  if (!JOB_STATUSES.includes(status)) {
    const error = new Error(`Status must be one of: ${JOB_STATUSES.join(', ')}.`);
    error.statusCode = 400;
    throw error;
  }

  if (!JOB_TYPES.includes(jobType)) {
    const error = new Error(`Job type must be one of: ${JOB_TYPES.join(', ')}.`);
    error.statusCode = 400;
    throw error;
  }

  const applicationDate = parseDate(body.applicationDate, 'Application date') || new Date();
  const followUpDate = parseDate(body.followUpDate, 'Follow-up date');

  if (followUpDate && followUpDate < applicationDate) {
    const error = new Error('Follow-up date cannot be before the application date.');
    error.statusCode = 400;
    throw error;
  }

  return {
    company,
    title,
    location: cleanText(body.location, 120),
    jobType,
    status,
    applicationDate,
    followUpDate,
    jobUrl: cleanText(body.jobUrl, 1000),
    salaryRange: cleanText(body.salaryRange, 80),
    notes: cleanText(body.notes, 2000),
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/jobs?search=react&status=Applied&sort=newest
router.get('/', async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    const search = cleanText(req.query.search, 100);
    const status = cleanText(req.query.status, 30);
    const sort = cleanText(req.query.sort, 30) || 'newest';

    if (status && status !== 'All') {
      if (!JOB_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status filter.' });
      }
      filter.status = status;
    }

    if (search) {
      const pattern = new RegExp(escapeRegex(search), 'i');
      filter.$or = [
        { company: pattern },
        { title: pattern },
        { location: pattern },
        { notes: pattern },
      ];
    }

    const sortOptions = {
      newest: { applicationDate: -1, createdAt: -1 },
      oldest: { applicationDate: 1, createdAt: 1 },
      company: { company: 1, applicationDate: -1 },
      followUp: { followUpDate: 1, applicationDate: -1 },
    };

    const jobs = await Job.find(filter).sort(sortOptions[sort] || sortOptions.newest);
    return res.json({ jobs, count: jobs.length });
  } catch (error) {
    return next(error);
  }
});

// GET /api/jobs/stats - dashboard totals and upcoming follow-ups
router.get('/stats', async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [statusCounts, total, upcomingFollowUps] = await Promise.all([
      Job.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Job.countDocuments({ user: req.user._id }),
      Job.find({
        user: req.user._id,
        followUpDate: { $gte: today },
        status: { $nin: ['Offer', 'Rejected'] },
      })
        .sort({ followUpDate: 1 })
        .limit(5),
    ]);

    const byStatus = Object.fromEntries(JOB_STATUSES.map((status) => [status, 0]));
    statusCounts.forEach((item) => {
      byStatus[item._id] = item.count;
    });

    return res.json({ total, byStatus, upcomingFollowUps });
  } catch (error) {
    return next(error);
  }
});

// POST /api/jobs
router.post('/', async (req, res, next) => {
  try {
    const job = await Job.create({ ...buildJobData(req.body), user: req.user._id });
    return res.status(201).json({ job });
  } catch (error) {
    return next(error);
  }
});

// GET /api/jobs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job application not found.' });
    return res.json({ job });
  } catch (error) {
    return next(error);
  }
});

// PUT /api/jobs/:id
router.put('/:id', async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      buildJobData(req.body),
      { new: true, runValidators: true }
    );

    if (!job) return res.status(404).json({ message: 'Job application not found.' });
    return res.json({ job });
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/jobs/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job application not found.' });
    return res.json({ message: 'Job application deleted successfully.' });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
