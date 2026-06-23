import { WeatherRequest } from "../models/WeatherRequest.js";
import { fetchWeatherBundle } from "../services/weatherService.js";
import { fetchLocationVideos } from "../services/youtubeService.js";
import { validateDateRange } from "../utils/dateValidation.js";

export async function getWeatherByLocation(req, res, next) {
  try {
    const bundle = await fetchWeatherBundle(
      req.params.location,
      req.query.startDate,
      req.query.endDate
    );
    const videos = await fetchLocationVideos(bundle.resolvedLocation);

    res.status(200).json({
      ...bundle,
      videos
    });
  } catch (error) {
    next(error);
  }
}

export async function createWeatherRequest(req, res, next) {
  try {
    validateDateRange(req.body.startDate, req.body.endDate);
    const record = await WeatherRequest.create(req.body);

    res.status(201).json({
      message: "Weather information saved successfully.",
      record
    });
  } catch (error) {
    next(error);
  }
}

export async function getHistory(_req, res, next) {
  try {
    const records = await WeatherRequest.find().sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    next(error);
  }
}

export async function updateWeatherRequest(req, res, next) {
  try {
    validateDateRange(req.body.startDate, req.body.endDate);

    const record = await WeatherRequest.findByIdAndUpdate(
      req.params.id,
      {
        startDate: req.body.startDate,
        endDate: req.body.endDate,
        notes: req.body.notes || ""
      },
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({ message: "Saved weather record was not found." });
    }

    return res.status(200).json(record);
  } catch (error) {
    return next(error);
  }
}

export async function deleteWeatherRequest(req, res, next) {
  try {
    const record = await WeatherRequest.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Saved weather record was not found." });
    }

    return res.status(200).json({ message: "Weather record deleted successfully." });
  } catch (error) {
    return next(error);
  }
}
