import { Router } from "express";
import { body, param } from "express-validator";
import {
  createWeatherRequest,
  deleteWeatherRequest,
  getHistory,
  getWeatherByLocation,
  updateWeatherRequest
} from "../controllers/weatherController.js";
import { validateRequest } from "../middleware/validationMiddleware.js";

const router = Router();

router.get("/weather/:location", getWeatherByLocation);

router.post(
  "/weather",
  [
    body("requestedLocation").trim().notEmpty().withMessage("Requested location is required."),
    body("resolvedLocation").trim().notEmpty().withMessage("Resolved location is required."),
    body("coordinates.lat").isFloat({ min: -90, max: 90 }),
    body("coordinates.lon").isFloat({ min: -180, max: 180 }),
    body("weather").isObject().withMessage("Weather information is required."),
    validateRequest
  ],
  createWeatherRequest
);

router.get("/history", getHistory);

router.put(
  "/weather/:id",
  [
    param("id").isMongoId().withMessage("A valid record id is required."),
    body("notes").optional().isString(),
    validateRequest
  ],
  updateWeatherRequest
);

router.delete(
  "/weather/:id",
  [param("id").isMongoId().withMessage("A valid record id is required."), validateRequest],
  deleteWeatherRequest
);

export default router;
