import PDFDocument from "pdfkit";
import json2csv from "json2csv";
import { WeatherRequest } from "../models/WeatherRequest.js";

const { Parser } = json2csv;

function simplifyRecord(record) {
  return {
    id: record._id.toString(),
    requestedLocation: record.requestedLocation,
    resolvedLocation: record.resolvedLocation,
    country: record.country,
    latitude: record.coordinates.lat,
    longitude: record.coordinates.lon,
    temperature: record.weather.temperature,
    condition: record.weather.condition,
    startDate: record.startDate,
    endDate: record.endDate,
    createdAt: record.createdAt
  };
}

export async function exportJson(_req, res, next) {
  try {
    const records = await WeatherRequest.find().sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    next(error);
  }
}

export async function exportCsv(_req, res, next) {
  try {
    const records = await WeatherRequest.find().sort({ createdAt: -1 });
    const parser = new Parser();
    const csv = parser.parse(records.map(simplifyRecord));

    res.header("Content-Type", "text/csv");
    res.attachment("weather-history.csv");
    res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
}

export async function exportPdf(_req, res, next) {
  try {
    const records = await WeatherRequest.find().sort({ createdAt: -1 });
    const doc = new PDFDocument({ margin: 40 });

    res.header("Content-Type", "application/pdf");
    res.attachment("weather-history.pdf");

    doc.pipe(res);
    doc.fontSize(18).text("Weather Request History", { underline: true });
    doc.moveDown();

    records.forEach((record, index) => {
      doc.fontSize(12).text(`${index + 1}. ${record.resolvedLocation}, ${record.country}`);
      doc.text(`Requested: ${record.requestedLocation}`);
      doc.text(`Temperature: ${record.weather.temperature} C`);
      doc.text(`Condition: ${record.weather.condition}`);
      doc.text(`Saved: ${record.createdAt.toISOString()}`);
      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    next(error);
  }
}
