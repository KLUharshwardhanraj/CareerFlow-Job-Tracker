const errorHandler = (error, req, res, next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }

  if (error.name === 'CastError' && error.kind === 'ObjectId') {
    return res.status(400).json({ message: 'Invalid ObjectId' });
  }

  res.status(500).json({ message: 'Server Error' });
};

module.exports = errorHandler;
