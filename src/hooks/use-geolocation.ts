import { useEffect, useState } from "react";
import type {Coordinates} from "@/api/types"

// Step 1: Define the GeolocationState interface
interface GeolocationState{
    
    // Will store {lat, lon} coordinates if location is found
    coordinates: Coordinates | null;
    
    // Will store error message if location cannot be found
    error: string | null;

    // Loading state while fetching the location
    isLoading: boolean;
}

// Step 2: Create the useGeolocation hook
export function useGeolocation(){
    // Step 3: Initialize state with default values
    const [locationData, setlocationData] = useState<GeolocationState>({
        
        coordinates: null,
        error: null,
        isLoading: true,
    });
    
    // Step 4: Function to get the current location
    const getLocation = () => {

        // Reset loading and error state before fetching
        setlocationData((prev) => ({...prev, isLoading: true, error: null}));

        // step 5: Check if geolocation is supported by the browser
        if(!navigator.geolocation){
            setlocationData({
                coordinates: null,
                error: "Geolocation is not supported by your browser.",
                isLoading: false,
            });
            return;
        }

        // Step 6: Use the Geolocation API to get the current position from the browser
        navigator.geolocation.getCurrentPosition(

            // Success callback
            (position) => {
                setlocationData({
                    coordinates: {
                        lat: position.coords.latitude,
                        lon: position.coords.longitude,
                    },
                    error: null,
                    isLoading: false,
                });
            },

            // Error callback
            function(error) {
                let errorMessage: string;

                // Map browser error codes to readable message
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = "Location permission denied. Please enable location access.";
                        break;

                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "Location information is unavailable.";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "The request to get user location timed out.";
                        break;
                    default:
                        errorMessage = "An unknown error occurred while retrieving location.";
                }

                setlocationData({
                    coordinates: null,
                    error: errorMessage,
                    isLoading: false,
                });
            },
            // step 7: Options for geolocation request
            {
                enableHighAccuracy: true, // try to get the most accurate position
                timeout: 5000, // wait for a maximum of 5 seconds
                maximumAge: 0, // Do not use cached location
            }
        );
    };
    
    // Step 8: Automatically fetch location on first render
    useEffect(() => {
        getLocation();
    }, []);
    
    // Step 9: Return state + method for manual refresh
    return {
        ...locationData, // Coordinates, errror, isLoading
        getLocation, // Allows re-fetching location on demand
    };
}
