import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import L from 'leaflet';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { formatShortDate } from '../utils/format.js';

// Map of one journey: a numbered red seal for each place, joined by an ink line
// in travel order. The map background comes from OpenStreetMap (free, no API key).
//   trip  - the journey
//   stops - its places that have a location, in travel order (at least one)
function RouteMap({ trip, stops }) {
  const [tilesFailed, setTilesFailed] = useState(false);
  const points = stops.map((stop) => [stop.lat, stop.lng]);

  return (
    <>
      {/* scrollWheelZoom is off so the page can be scrolled past the map.
          zoomAnimation is off because Leaflet does not cancel a running zoom animation when
          the map is removed, which caused an error when leaving the page at that moment. */}
      <MapContainer
        className="route-map"
        center={points[0]}
        zoom={13}
        scrollWheelZoom={false}
        zoomAnimation={false}
      >
        <TileLayer
          className="route-map__tiles"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          crossOrigin="anonymous" // lets the service worker store the map images for offline use
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          eventHandlers={{
            tileerror: () => setTilesFailed(true),
            tileload: () => setTilesFailed(false),
          }}
        />

        <Polyline positions={points} pathOptions={{ color: '#1a1a1a', weight: 3, opacity: 0.7, dashArray: '2 8' }} />

        {stops.map((stop, index) => (
          <Marker key={stop.id} position={[stop.lat, stop.lng]} icon={sealIcon(index + 1)} title={stop.title}>
            <Popup>
              <strong>{stop.title}</strong>
              <br />
              {formatShortDate(stop.date)} · <Link to={`/trips/${trip.id}/stops/${stop.id}/edit`}>Open</Link>
            </Popup>
          </Marker>
        ))}

        <FitToRoute points={points} />
      </MapContainer>

      {tilesFailed && (
        <p className="route-map__note" role="status">
          The map background needs an internet connection. Your route is still shown.
        </p>
      )}
    </>
  );
}

// Moves and zooms the map so every place is visible, and does it again only when
// a coordinate really changes. useMap() gives access to the Leaflet map object.
function FitToRoute({ points }) {
  const map = useMap();
  // `points` is a new array on every render; its text form is equal when nothing changed
  const key = JSON.stringify(points);

  useEffect(() => {
    map.fitBounds(JSON.parse(key), { padding: [36, 36], maxZoom: 14 });
  }, [map, key]);

  return null;
}

// A marker drawn with HTML and CSS instead of Leaflet's default image
function sealIcon(number) {
  return L.divIcon({
    className: 'route-marker',
    html: String(number),
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

export default RouteMap;
