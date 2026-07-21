// src/middlewares/loggerMiddleware.js

const requestLogger = (req, res, next) => {
  // 1. Get a clean timestamp
  const timestamp = new Date().toISOString();

  // 2. Extract the HTTP method and the requested URL path
  const { method, originalUrl } = req;

  // 3. Log the structured information to the console
  console.log(`[${timestamp}] ${method} ${originalUrl}`);

  // 4. Crucial: Call next() to allow Express to move on to your routes.
  // If you forget this, the incoming request will hang forever.
  next();
};

module.exports = requestLogger;
