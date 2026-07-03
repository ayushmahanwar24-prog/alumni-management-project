import { HttpError } from "../utils/httpError.js";

export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new HttpError(401, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new HttpError(403, `Access denied. Requires role: ${allowedRoles.join(" or ")}`));
    }

    next();
  };
};
