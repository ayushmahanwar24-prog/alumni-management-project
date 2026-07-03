import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    type: {
      type: String,
      enum: ["full-time", "internship", "contract", "remote"],
      default: "full-time"
    },
    skillsRequired: [
      {
        type: String,
        trim: true,
        maxlength: 50
      }
    ],
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    applicationUrl: {
      type: String,
      trim: true,
      maxlength: 500
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    }
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", companyName: "text", location: "text", skillsRequired: "text" });

export const Job = mongoose.model("Job", jobSchema);
