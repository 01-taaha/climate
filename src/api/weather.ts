import { API_CONFIG } from "./config";
import type { Coordinates, ForecastData, GeocodingResponse, WeatherData } from "./types";

class WeatherAPI {
    // Private functions cannot be accessed from outside
    private createUrl(endpoint: string, params: Record<string, string | number>) {
        const searchParams = new URLSearchParams({
            appid: API_CONFIG.API_KEY,
            ...params,
        });
        // Construct the full URL with the base endpoint and query parameters
        // This allows us to easily add or modify query parameters in the future
        // The URLSearchParams object automatically encodes the parameters
        return `${endpoint}?${searchParams.toString()}`;
    }

    private async fetchData<T>(url: string): Promise<T> {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.statusText}`);
        }
        // Parse the JSON response and return it
        return response.json();
    }

    // Public methods to interact with the API, and accessed from outside
    async getCurrentWeather({ lat, lon }: Coordinates): Promise<WeatherData> {
        const url = this.createUrl(`${API_CONFIG.BASE_URL}/weather`, { lat: lat.toString(), lon: lon.toString(), units: API_CONFIG.DEFAULT_PARAMS.units });

        return this.fetchData<WeatherData>(url);
    }

    async getForecast({ lat, lon }: Coordinates): Promise<ForecastData> {
        const url = this.createUrl(`${API_CONFIG.BASE_URL}/forecast`, { lat: lat.toString(), lon: lon.toString(), units: API_CONFIG.DEFAULT_PARAMS.units });

        return this.fetchData<ForecastData>(url);
    }
    async reverseGeocode({ lat, lon }: Coordinates): Promise<GeocodingResponse[]> {
        const url = this.createUrl(`${API_CONFIG.GEO}/reverse`, { 
            lat: lat.toString(), 
            lon: lon.toString(), 
            limit: 1 });

        return this.fetchData<GeocodingResponse[]>(url);
    }


    async searchLocations(query: string): Promise<GeocodingResponse[]> {
        const url = this.createUrl(`${API_CONFIG.GEO}/direct`, {
            q: query,
            limit: "5",
        })
        return this.fetchData<GeocodingResponse[]>(url);
    }



}

export const weatherAPI = new WeatherAPI();