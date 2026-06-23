import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

export function MapView({ data }) {
  if (!data?.coordinates) {
    return null;
  }

  const position = [data.coordinates.lat, data.coordinates.lon];

  return (
    <section className="section-block">
      <h2>Selected location</h2>
      <MapContainer center={position} zoom={10} className="map" key={position.join(",")}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={markerIcon}>
          <Popup>{data.resolvedLocation}</Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}
