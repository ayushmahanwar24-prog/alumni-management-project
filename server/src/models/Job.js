import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },
    description: {
      type: String,
      required: true,
      maxlength: 3000
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true
    },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship"],
      required: true
    },
    salary: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: "USD"
      }
    },
    requiredSkills: [String],
    qualifications: {
      minExperience: {
        type: Number,
        default: 0
      },
      preferredDegree: String
    },
    deadline: Date,
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    },
    applicationLink: String,
    contactEmail: String
  },
  {
    timestamps: true
  }
);

jobSchema.index({ title: "text", description: "text", company: "text" });

export const Job = mongoose.model("Job", jobSchema);
