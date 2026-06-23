import { useState } from "react";

export function useGeolocation() {
  const [isLocating, setIsLocating] = useState(false);

  function getCurrentPosition() {
    if (!("geolocation" in navigator)) {
      return Promise.reject(new Error("Your browser does not support geolocation."));
    }

    setIsLocating(true);

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          setIsLocating(false);
          if (error.code === error.PERMISSION_DENIED) {
            reject(new Error("Location permission was denied."));
          } else {
            reject(new Error("Could not read your current location."));
          }
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  return { getCurrentPosition, isLocating };
}
