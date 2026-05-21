class ApiResponse {
  constructor() {
    this.successResponse = this.successResponse.bind(this);
    this.errorResponse = this.errorResponse.bind(this);
  }
  /**
   * Standard success response
   * @param {Object} res - Express response object
   * @param {number} statusCode - HTTP status code
   * @param {string} message - Success message
   * @param {Object} data - Response data
   */
  successResponse(res, statusCode, message, data = {}) {
    res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }
  /**
   * Standard error response
   * @param {Object} res - Express response object
   * @param {number} statusCode - HTTP status code
   * @param {string} message - Error message
   * @param {Object} error - Error details
   */
  errorResponse(res, statusCode, message, error = {}) {
    res.status(statusCode).json({
      success: false,
      message,
      error: {
        message: error.message || message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
    });
  }
  /**
   * Standard validation error response
   * @param {Object} res - Express response object
   * @param {number} statusCode - HTTP status code
   * @param {string} message - Error message
   * @param {Object} errors - Validation errors
   */
  validationErrorResponse(res, statusCode, message, errors = {}) {
    res.status(statusCode).json({
      success: false,
      message,
      errors,
    });
  }
}
module.exports = new ApiResponse();
