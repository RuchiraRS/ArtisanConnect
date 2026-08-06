// Small helper to keep API responses consistent across controllers
const sendResponse = (res, statusCode, data, extra = {}) => {
  res.status(statusCode).json({
    success: true,
    data,
    ...extra,
  });
};

module.exports = sendResponse;
