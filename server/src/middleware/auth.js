import { verifyToken } from "../utils/jwt.js";
import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";

export const requireAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      throw new HttpError(401, "Missing authorization token");
    }

    const userId = verifyToken(token);
    const user = await User.findById(userId);

    if (!user) {
      throw new HttpError(401, "User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
