import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    eventDate: {
      type: Date,
      required: true
    },
    mode: {
      type: String,
      enum: ["online", "offline", "hybrid"],
      default: "online"
    },
    venue: {
      type: String,
      trim: true,
      maxlength: 160
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

eventSchema.index({ title: "text", description: "text", venue: "text" });

export const Event = mongoose.model("Event", eventSchema);
