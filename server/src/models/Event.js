import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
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
      maxlength: 2000
    },
    eventDate: {
      type: Date,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    registrationLink: String,
    eventType: {
      type: String,
      enum: ["Webinar", "Meetup", "Conference", "Workshop", "Networking"],
      default: "Meetup"
    },
    capacity: Number,
    registrations: [
      {
        alumnus: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        },
        registeredAt: {
          type: Date,
          default: Date.now
        }
      }
    ],
    thumbnail: String
  },
  {
    timestamps: true
  }
);

eventSchema.index({ title: "text", description: "text", eventDate: 1 });

export const Event = mongoose.model("Event", eventSchema);
