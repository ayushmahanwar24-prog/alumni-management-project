import { User } from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { signToken } from "../utils/jwt.js";
import { loginSchema, signupSchema } from "../validators/auth.validators.js";

const buildAuthResponse = (user) => ({
  user,
  token: signToken(user._id.toString())
});

export const signup = async (req, res, next) => {
  try {
    const data = signupSchema.parse(req.body);
    const existingUser = await User.findOne({ email: data.email });

    if (existingUser) {
      throw new HttpError(409, "An account with this email already exists");
    }

    const user = await User.create(data);
    res.status(201).json(buildAuthResponse(user));
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email }).select("+password");

    if (!user || !(await user.comparePassword(data.password))) {
      throw new HttpError(401, "Invalid email or password");
    }

    res.json(buildAuthResponse(user));
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = (req, res) => {
  res.json({ user: req.user });
};
