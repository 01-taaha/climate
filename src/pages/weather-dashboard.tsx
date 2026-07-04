
import CurrentWeather from "@/components/current-weather";
import HourlyTemperature from "@/components/hourly-temperature";
import WeatherSkeleton from "@/components/loading-skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import WeatherDetails from "@/components/weather-details";
import { useGeolocation } from "@/hooks/use-geolocation";
import { useForecastQuery, useReverseGeocodeQuery, useWeatherQuery } from "@/hooks/use-weather";
import { AlertTriangle, MapPin, RefreshCw } from "lucide-react";
// import WeatherDashboard from "@/components/weather-forecast";
import WeatherForecast from "@/components/weather-forecast";

const WeatherDashboardPage = () => {

    const {coordinates, error: locationError, isLoading: locationLoading, getLocation,} = useGeolocation();

    const weatherQuery = useWeatherQuery(coordinates);
    const forecastQuery = useForecastQuery(coordinates);
    const locationQuery = useReverseGeocodeQuery(coordinates);

    // console.log(coordinates);
    
    console.log(locationQuery);

    const handleRefresh = () => {
        getLocation();
        if (coordinates) {
            // console.log("Location refreshed:", coordinates);
            // Reload the weather data
            weatherQuery.refetch();
            forecastQuery.refetch();
            locationQuery.refetch();
        }
    };

    if(locationLoading) {
        return <WeatherSkeleton />
    }

    if(locationError) {
        return (
            <Alert variant={"destructive"}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Location Error</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>
                        {locationError}
                    </p>
                    <Button onClick={getLocation} variant={"outline"} className="w-fit">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enable Location
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }

    if(!coordinates) {
        return (
            <Alert variant={"destructive"}>
                <AlertTitle>Location Require</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>
                        Please enable location services to get the weather for your current location.
                    </p>
                    <Button onClick={getLocation} variant={"outline"} className="w-fit">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enable Location
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }

    const locationName = locationQuery.data?.[0];

    if(weatherQuery.error || forecastQuery.error){
        return(
            <Alert variant={"destructive"}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>Failed to fetch weather data. Please try again.</p>
                    <Button onClick={handleRefresh} variant={"outline"} className="w-fit">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Retry
                    </Button>
                </AlertDescription>
            </Alert>
        )
    }

    if(!weatherQuery.data || !forecastQuery.data) {
        return <WeatherSkeleton />;
    }

    return(
        <div className="space-y-4">
            {/* Favorite Cities */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold tracking-tight">
                    My location
                </h1>
                <Button
                    variant={"outline"}
                    size={"icon"}
                    onClick={handleRefresh}
                    disabled={weatherQuery.isFetching || forecastQuery.isFetching}
                >
                    <RefreshCw className={`h-4 w-4${weatherQuery.isFetching ? " animate-spin" : ""}`} 
                    />
                </Button>
            </div>
            
            {/* Current and Hourly Forecast */}
            <div className="grid gap-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Current Weather*/}
                    <CurrentWeather data={weatherQuery.data} locationName={locationName}/>
                    {/* Hourly Temperature */}
                    <HourlyTemperature data={forecastQuery.data} />
                    
                </div>
                <div>
                    {/* details */}
                    <WeatherDetails data={weatherQuery.data} />
                    {/* forecast */}
                    <WeatherForecast data={forecastQuery.data}/>
                </div>
            </div>

        </div>
    );
}

export default WeatherDashboardPage