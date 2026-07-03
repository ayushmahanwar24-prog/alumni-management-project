import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { verifyToken } from "../utils/jwt.js";

export const requireAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new HttpError(401, "Authentication token is required");
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyToken(token);
    const user = await User.findById(payload.sub);

    if (!user) {
      throw new HttpError(401, "User no longer exists");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new HttpError(401, "Invalid or expired authentication token"));
    }

    next(error);
  }
};
