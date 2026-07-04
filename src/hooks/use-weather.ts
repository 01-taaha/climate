import type {Coordinates} from "@/api/types"
import {weatherAPI} from "@/api/weather"
import {useQuery} from "@tanstack/react-query"
// import { Search } from "lucide-react";

// Define query key generator functions for different weather related requests, These functions create unique keys for react query's catching system.
// Passing coordinates ensures that data is cached separately for each location.
export const WEATHER_KEYS = {
    // Current Weather key
    weather: (coords: Coordinates) => ["weather", coords] as const,
    // Forecast key
    forecast: (coords: Coordinates) => ["forecast", coords] as const,
    // Reverse Geocode key
    location: (coords: Coordinates) => ["location", coords] as const,

    search: (query: string) => ["location-search", query] as const,
};


// Hook to fetch the Current Weather data based on given coordinates.
export function useWeatherQuery( coordinates: Coordinates | null) {
    return useQuery({
        // Generate a unique key for caching, if no "coordinates", use dummy {lat: 0, lon: 0}, just to maintain type consistency.
        queryKey: WEATHER_KEYS.weather(coordinates ?? { lat: 0, lon: 0 }),
        // Fetch function: Calls weatherAPI only of valid coordinates exists, else return null.
        queryFn: () => coordinates ? weatherAPI.getCurrentWeather(coordinates): null,
        // 'enabled' ensure that the query only runs when coordinates are available.
        enabled: !! coordinates,
    });
};

// Hook to fetch the Current Weather data based on given coordinates.
export function useForecastQuery(coordinates: Coordinates | null) {
    return useQuery({
        queryKey: WEATHER_KEYS.forecast(coordinates ?? { lat: 0, lon: 0 }),
        queryFn: () => coordinates ? weatherAPI.getForecast(coordinates) : null,
        enabled: !! coordinates,
    })
};

// Hook to perform REVERSE GEOCODING (convert lat/lon ➡️ location name).
export function useReverseGeocodeQuery(coordinates: Coordinates | null) {
    return useQuery({
        queryKey: WEATHER_KEYS.location(coordinates ?? { lat: 0, lon: 0 }),
        queryFn: () => coordinates ? weatherAPI.reverseGeocode(coordinates) : null,
        enabled: !! coordinates,
    });
};

// Hook to SEARCH LOCATIONS based on a query sting (e.g., city name)
export function useLocationSearch(query: string) {
    return useQuery({
        queryKey: WEATHER_KEYS.search(query),
        queryFn: () => weatherAPI.searchLocations(query),
        // Only enable the query if the search string is not empty
        enabled: query.length >= 3,
    })
}