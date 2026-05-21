const jwt = require("jsonwebtoken");
const dotenv = require("dotenv")
const apiResponse = require("../src/utils/ApiResponse");



dotenv.config()

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies?.token;


    if (!token) {
      return apiResponse.errorResponse(res, 200, "Session expired login again!");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

   
    if (!decoded.id || !decoded.role) {
      return apiResponse.errorResponse(res, 401, "Invalid token payload");
    }

    // check expiration date is of 3 days
    if (decoded.exp < Date.now() / 1000) {
      return apiResponse.errorResponse(res, 401, "Token expired");
    }

    // Attach user to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
      permissions: decoded.permissions,
    };

    next();
  } catch (error) {
    const message =
      error.name === "TokenExpiredError"
        ? "Token expired"
        : "Invalid token";

    return apiResponse.errorResponse(res, 401, message, error);
  }
};

module.exports = authMiddleware;
