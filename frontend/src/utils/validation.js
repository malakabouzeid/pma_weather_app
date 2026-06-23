const coordinatePattern = /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/;

export function validateLocationInput(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Please enter a city, zip code, landmark, or GPS coordinates.";
  }

  if (trimmed.length < 2) {
    return "Please enter a more specific location.";
  }

  if (coordinatePattern.test(trimmed)) {
    const [lat, lon] = trimmed.split(",").map((part) => Number(part.trim()));

    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return "Coordinates must use latitude -90 to 90 and longitude -180 to 180.";
    }
  }

  return "";
}

export function validateDateRange(startDate, endDate) {
  if (!startDate && !endDate) {
    return "";
  }

  if (!startDate || !endDate) {
    return "Choose both a start date and an end date.";
  }

  if (new Date(startDate) > new Date(endDate)) {
    return "Start date must be before or equal to end date.";
  }

  return "";
}
