function errorHandler(error, req, res, next) {
  // Log details on the server, but do not expose stack traces to API clients.
  console.error(error);

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Request body contains invalid JSON."
    });
  }

  if (error.name === "ValidationError") {
    const details = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      error: "Bad Request",
      message: "Database validation failed.",
      details
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      error: "Bad Request",
      message: "A supplied value has an invalid format."
    });
  }

  return res.status(500).json({
    error: "Internal Server Error",
    message: "An unexpected server error occurred."
  });
}

module.exports = errorHandler;