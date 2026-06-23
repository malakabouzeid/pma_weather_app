import mongoose from "mongoose";

const coordinatesSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true }
  },
  { _id: false }
);

const weatherRequestSchema = new mongoose.Schema(
  {
    requestedLocation: { type: String, required: true, trim: true },
    resolvedLocation: { type: String, required: true, trim: true },
    country: { type: String, trim: true },
    coordinates: { type: coordinatesSchema, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    weather: { type: mongoose.Schema.Types.Mixed, required: true },
    forecast: [{ type: mongoose.Schema.Types.Mixed }],
    videos: [{ type: mongoose.Schema.Types.Mixed }],
    notes: { type: String, default: "" }
  },
  { timestamps: true }
);

export const WeatherRequest = mongoose.model("WeatherRequest", weatherRequestSchema);
