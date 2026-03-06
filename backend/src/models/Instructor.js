import mongoose from "mongoose";

const instructorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    emailId: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
    skillProvided: {
      type: String,
      required: true,
    },
    availability: {
      type: String,
      enum: ["Weekdays", "Weekends", "Both"],
      required: true,
    },
    cost: {
      type: Number,
      required: true,
    },
    experienceYears: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    
  },
  { timestamps: true }
);

const Instructor = mongoose.model("Instructor", instructorSchema);

export default Instructor;