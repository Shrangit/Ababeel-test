'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LoadScript, GoogleMap, Marker } from '@react-google-maps/api';

const MapSelector = () => {
  const searchParams = useSearchParams();
  const [map, setMap] = useState(null);
  const [places, setPlaces] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  
  const lat = parseFloat(searchParams.get('lat'));
  const lng = parseFloat(searchParams.get('lng'));
  const type = searchParams.get('type');
  
  useEffect(() => {
    if (lat && lng) {
      setUserLocation({ lat, lng });
    }
  }, [lat, lng]);

  const handleMapLoad = (map) => {
    setMap(map);
    if (userLocation) {
      const service = new google.maps.places.PlacesService(map);
      const request = {
        location: userLocation,
        radius: 3000,
        type: type,
      };

      service.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          setPlaces(results);
        }
      });
    }
  };

  const handlePlaceSelect = (place) => {
    const coords = `${place.geometry.location.lat()}, ${place.geometry.location.lng()}`;
    
    // Send coordinates back to the parent window
    window.opener.postMessage({
      type: 'PLACE_SELECTED',
      placeType: type,
      coords: coords
    }, window.location.origin);
    
    window.close();
  };

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}
      libraries={["places"]}
    >
      <div style={{ height: '100vh', width: '100%' }}>
        <GoogleMap
          center={userLocation || { lat: 20.5937, lng: 78.9629 }}
          zoom={14}
          mapContainerStyle={{ width: '100%', height: '100%' }}
          onLoad={handleMapLoad}
        >
          {/* Marker for user's current location */}
          {userLocation && (
            <Marker
              position={userLocation}
              label="You are here"
              icon={{
                url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
              }}
            />
          )}
          
          {/* Markers for nearby places */}
          {places.map((place, idx) => (
            <Marker
              key={idx}
              position={{
                lat: place.geometry.location.lat(),
                lng: place.geometry.location.lng(),
              }}
              onClick={() => handlePlaceSelect(place)}
            />
          ))}
        </GoogleMap>
      </div>
    </LoadScript>
  );
};

export default MapSelector;