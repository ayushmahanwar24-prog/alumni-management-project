import mongoose from "mongoose";

const alumniProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    batch: {
      type: Number,
      required: true,
      min: 1980,
      max: new Date().getFullYear() + 5
    },
    department: {
      type: String,
      required: true,
      enum: ["Computer Science", "Engineering", "Business", "Arts", "Science", "Commerce"]
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      default: null
    },
    city: {
      type: String,
      default: null
    },
    employment: {
      company: {
        type: String,
        default: null
      },
      designation: {
        type: String,
        default: null
      },
      joinDate: {
        type: Date,
        default: null
      }
    },
    linkedinProfile: {
      type: String,
      default: null
    },
    cvLink: {
      type: String,
      default: null
    },
    bio: {
      type: String,
      maxlength: 500,
      default: null
    }
  },
  {
    timestamps: true
  }
);

alumniProfileSchema.index({ fullName: "text", email: "text", department: "text", batch: 1 });

export const AlumniProfile = mongoose.model("AlumniProfile", alumniProfileSchema);
