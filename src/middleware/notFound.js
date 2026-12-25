
function notFound(req, res, next) {
  res.status(404).json({
    error: {
      status: 404,
      message: 'Route not found'
    }
  });
}

module.exports = notFound;
