import mongoose, { Schema, model } from "mongoose";

const questionSchema = new Schema(
  {
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Session",
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (value) {
          return value.length >= 2 && value.length <= 5;
        },
        message: "Options must be between 2 and 5",
      },
    },
    correctAnswerIndex: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Question =
  mongoose.models.Question || model("Question", questionSchema);

export default Question;