import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    // Customer Info
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },

    // Location
    state: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },

    // Service Info
    service: {
      type: String,
      required: true,
      trim: true,
    },

    // Property Details
    squareFootage: {
      type: Number,
      min: 0,
    },
    bedrooms: {
      type: Number,
      min: 0,
      default: 0,
    },
    bathrooms: {
      type: Number,
      min: 0,
      default: 0,
    },
    kitchens: {
      type: Number,
      min: 0,
      default: 0,
    },
    livingAreas: {
      type: Number,
      min: 0,
      default: 0,
    },
    floors: {
      type: Number,
      min: 1,
      default: 1,
    },

    // Booking Schedule
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
      trim: true,
    },

    // Status Management
    status: {
      type: String,
      enum: ["processing", "completed", "declined"],
      default: "processing", // automatic default
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);