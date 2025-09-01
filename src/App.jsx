import { useState } from "react";
import { useGeolocation } from "./useGeolocation";

// function useGeolocation() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [countClicks, setCountClicks] = useState(0);
//   const [position, setPosition] = useState({});
//   const [error, setError] = useState(null);

//   function getPosition() {
//     setCountClicks((count) => count + 1);

//     if (!navigator.geolocation)
//       return setError("Your browser does not support geolocation");

//     setIsLoading(true);
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         setPosition({
//           lat: pos.coords.latitude,
//           lng: pos.coords.longitude,
//         });
//         setIsLoading(false);
//       },
//       (error) => {
//         setError(error.message);
//         setIsLoading(false);
//       }
//     );
//   }
//   return { countClicks, error, getPosition, isLoading, position };
// }

export default function App() {
  const [countClicks, setCountClicks] = useState(0);
  const { error, getPosition, isLoading, position } = useGeolocation();
  function handleCountClicks() {
    setCountClicks((countClicks) => countClicks + 1);
  }
  const { lat, lng } = position;

  return (
    <div>
      <button
        onClick={() => {
          getPosition();
          handleCountClicks();
        }}
        disabled={isLoading}
      >
        Get my position
      </button>

      {isLoading && <p>Loading position...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && lat && lng && (
        <p>
          Your GPS position:{" "}
          <a
            target="_blank"
            rel="noreferrer"
            href={`https://www.openstreetmap.org/#map=16/${lat}/${lng}`}
          >
            {lat}, {lng}
          </a>
        </p>
      )}

      <p>You requested position {countClicks} times</p>
    </div>
  );
}
