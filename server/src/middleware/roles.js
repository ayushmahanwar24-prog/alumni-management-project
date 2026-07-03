import { HttpError } from "../utils/httpError.js";

export const requireRole = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new HttpError(403, "You do not have permission to perform this action"));
  }

  next();
};
