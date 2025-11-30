import { useState, useEffect } from "react";
import { describeWeatherCode, getWeatherIcon } from "./utils/weatherCode.js";
import { formatDate } from "./utils/dateFormate.js";
// import { formatDate } from "./utils/dateFormat.js";

function App() {
  const [city, setCity] = useState("city");
  const [cityInput, setCityInput] = useState(city);
  const [latLong, setLatLong] = useState({ lat: 0, long: 0 });
  const [weather, setWeather] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!cityInput) return;

    setCity(cityInput);
    setIsLoading(true);

    const result = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityInput}&count=1`
    ).then((res) => res.json());

    const lat = result?.results?.[0]?.latitude;
    const long = result?.results?.[0]?.longitude;

    setLatLong({ lat, long });

    getWeather({ lat, long });
  };

  const getWeather = async ({ lat, long }) => {
    const result = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    ).then((res) => res.json());

    setWeather(result);
    setIsLoading(false);
  };
  useEffect(() => {
    handleSearch();
  }, []); 

  return (
    <div className="min-h-screen px-4 md:px-6 py-10 flex flex-col items-center">

      <h1 className="text-center text-3xl md:text-4xl font-bold mb-8">
        Weather Buddy SA
      </h1>

      {/* Search Input */}
      <div className="w-full max-w-2xl border border-gray-600 rounded-md">
        <div className="flex flex-col md:flex-row gap-3 items-center w-full p-4">
          <input
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            type="text"
            placeholder="Search for a city"
            className="w-full p-2 border border-gray-600 rounded-md bg-transparent text-white"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-500 text-white p-2 rounded-md w-full md:w-[150px] cursor-pointer"
          >
            Get Weather
          </button>
        </div>
      </div>

      <div className="text-white mt-3">{isLoading ? "Loading..." : ""}</div>

      {/* Weather Card */}
      {weather.current && (
        <div
          className="w-full max-w-2xl mx-auto mt-10 p-6 md:p-10 rounded-xl 
           border border-white/10 shadow-xl"
        >
          <p className="text-center text-xs md:text-sm tracking-widest text-gray-400">
            NOW IN
          </p>

          <h2 className="text-center text-2xl md:text-3xl font-semibold mt-1">
            {city}
          </h2>

          <div className="flex justify-center mt-4">
            <div className="text-5xl md:text-5xl text-center">
              {getWeatherIcon(weather.current.weather_code)}
            </div>
          </div>

          <h1 className="text-center text-5xl md:text-5xl font-bold mt-2">
            {Math.round(weather.current.temperature_2m)}°C
          </h1>

          <p className="text-center text-gray-300 text-lg">
            {describeWeatherCode(weather.current.weather_code)}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-8">
            <div className="bg-white/5 rounded-xl p-3 md:p-4 text-left ">
              <p className="text-xs text-gray-400">HUMIDITY</p>
              <p className="text-lg md:text-xl font-bold">
                {weather.current.relative_humidity_2m}%
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-3 md:p-4 text-left">
              <p className="text-xs text-gray-400">WIND</p>
              <p className="text-lg md:text-xl font-bold">
                {Math.round(weather.current.wind_speed_10m)} km/h
              </p>
            </div>

            <div className="bg-white/5 rounded-xl p-3 md:p-4 text-left">
              <p className="text-xs text-gray-400">FEELS LIKE</p>
              <p className="text-lg md:text-xl font-bold">
                {Math.round(weather.current.apparent_temperature)}°C
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Forecast */}
      {weather.daily && (
        <div className="w-full max-w-2xl mx-auto mt-10">
          <h3 className="text-lg font-semibold mb-4">Upcoming Forecast</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weather.daily.time.slice(0, 5).map((date, i) => (
              <div
                key={date}
                className="bg-white/5 p-4 rounded-xl flex justify-between items-center"
              >
                <div>
                  <p className="text-sm text-gray-300">{formatDate(date)}</p>
                  <p className="font-semibold">
                    {describeWeatherCode(weather.daily.weather_code[i])}
                  </p>
                </div>

                <div className="flex flex-row items-center">
                  <div className="text-3xl">
                    {getWeatherIcon(weather.daily.weather_code[i])}
                  </div>
                  <div className="gap-2 flex flex-col items-end ml-4">
                    <p className="text-sm font-semibold">
                      {Math.round(weather.daily.temperature_2m_max[i])}°C
                    </p>
                    <p className="text-xs text-gray-400">
                      {Math.round(weather.daily.temperature_2m_min[i])}°C
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;