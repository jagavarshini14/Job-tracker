function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

// Central error handler so routes can simply call next(error).
function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID in the request.' });
  }

  const statusCode = error.statusCode || 500;
  return res.status(statusCode).json({
    message: statusCode === 500 ? 'Something went wrong on the server.' : error.message,
  });
}

module.exports = { notFound, errorHandler };
