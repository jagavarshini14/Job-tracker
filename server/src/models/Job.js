const mongoose = require('mongoose');

const JOB_STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance', 'Other'];

const jobSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [120, 'Company cannot be longer than 120 characters'],
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: [120, 'Job title cannot be longer than 120 characters'],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [120, 'Location cannot be longer than 120 characters'],
      default: '',
    },
    jobType: {
      type: String,
      enum: JOB_TYPES,
      default: 'Full-time',
    },
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: 'Applied',
      index: true,
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    followUpDate: {
      type: Date,
      default: null,
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: [1000, 'Job URL is too long'],
      default: '',
      validate: {
        validator(value) {
          if (!value) return true;
          try {
            const url = new URL(value);
            return ['http:', 'https:'].includes(url.protocol);
          } catch {
            return false;
          }
        },
        message: 'Job URL must start with http:// or https://',
      },
    },
    salaryRange: {
      type: String,
      trim: true,
      maxlength: [80, 'Salary range cannot be longer than 80 characters'],
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes cannot be longer than 2000 characters'],
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
module.exports.JOB_STATUSES = JOB_STATUSES;
module.exports.JOB_TYPES = JOB_TYPES;
