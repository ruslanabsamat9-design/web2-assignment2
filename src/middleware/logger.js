
function logger(req, res, next) {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;

    console.log(
      `${req.method} ${req.originalUrl} | ` +
      `${req.id.slice(0, 8)} | ` +
      `${res.statusCode} | ${duration}ms`
    );
  });

  next();
}

module.exports = logger;
