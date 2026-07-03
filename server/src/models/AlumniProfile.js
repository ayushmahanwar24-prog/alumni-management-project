import mongoose from "mongoose";

const employmentSchema = new mongoose.Schema(
  {
    company: { type: String, trim: true, maxlength: 120 },
    role: { type: String, trim: true, maxlength: 120 },
    location: { type: String, trim: true, maxlength: 120 },
    status: {
      type: String,
      enum: ["employed", "seeking", "studying", "entrepreneur", "other"],
      default: "seeking"
    },
    startedAt: Date
  },
  { _id: false }
);

const alumniProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 120
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30
    },
    city: {
      type: String,
      trim: true,
      maxlength: 80
    },
    batch: {
      type: Number,
      required: true,
      min: 1950,
      max: 2100
    },
    department: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    degree: {
      type: String,
      trim: true,
      maxlength: 120
    },
    gpa: {
      type: Number,
      min: 0,
      max: 10
    },
    skills: [
      {
        type: String,
        trim: true,
        maxlength: 50
      }
    ],
    cvUrl: {
      type: String,
      trim: true,
      maxlength: 500
    },
    summary: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    employment: employmentSchema,
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

alumniProfileSchema.index({
  fullName: "text",
  email: "text",
  department: "text",
  city: "text",
  skills: "text",
  "employment.company": "text",
  "employment.role": "text"
});

export const AlumniProfile = mongoose.model("AlumniProfile", alumniProfileSchema);
