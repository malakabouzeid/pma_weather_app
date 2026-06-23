export function validateDateRange(startDate, endDate) {
  if (!startDate && !endDate) {
    return { start: undefined, end: undefined };
  }

  if (!startDate || !endDate) {
    const error = new Error("Both startDate and endDate are required when using a date range.");
    error.status = 400;
    throw error;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    const error = new Error("Date range must use valid dates.");
    error.status = 400;
    throw error;
  }

  if (start > end) {
    const error = new Error("Start date must be before or equal to end date.");
    error.status = 400;
    throw error;
  }

  return { start, end };
}
