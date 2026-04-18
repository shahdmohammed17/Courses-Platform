import mongoose, { Schema, model } from "mongoose";

const sessionSchema = new Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    order: {
      type: Number,
      required: true,
      min: 1,
    },
    contentType: {
      type: String,
      enum: ["video", "pdf"],
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    duration: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Session = mongoose.models.Session || model("Session", sessionSchema);

export default Session;