import { useState } from "react";
import { describeWeatherCode, getWeatherIcon } from "./utils/weatherCode.js";

function App() {
  const [city, setCity] = useState("");
  const [cityInput, setCityInput] = useState(city);
  const [latLong, setLatLong] = useState({
    lat: 0,
    long: 0,
  });
  const [weather, setWeather] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (cityInput) {
      setCity(cityInput);

      setIsLoading(true);
      const result = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityInput}&count=1`
      ).then((res) => res.json());

      setLatLong({
        lat: result?.results?.[0]?.latitude,
        long: result?.results?.[0]?.longitude,
      });

      getWeather(latLong);
    }
  };

  const getWeather = async (latLong) => {
    const result = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latLong.lat}&longitude=${latLong.long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min`
    ).then((res) => res.json());

    setWeather(result);

    setIsLoading(false);

    console.log("result", result);
  };

  return (
    <>
      <div className="flex flex-col items-center w-full p-5">
        <div className="text-[48px] font-bold text-white">Weather App</div>

        {/* Search Input */}
        <div className="w-[800px] border border-gray-600 rounded-md mt-6">
          <div className="flex space-x-3 items-center justify-between w-full p-5">
            <input
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              type="text"
              placeholder="Search for a city"
              className="w-full p-3 border border-gray-600 rounded-md"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-500 text-white hover:bg-blue-600 font-bold p-3 rounded-md w-[150px] cursor-pointer"
            >
              Get Weather
            </button>
          </div>
        </div>

        <div className="text-white mt-4 text-xl">{isLoading ? "Loading ......" : ""}</div>

        {/* current weather */}

        <div className="text-white">
          {/* {weather?.current ? ( */}
          <div className="w-[800px] h-auto p-8 mt-8 border border-gray-600 shadow-2xl shadow-sky-950 rounded-md">

              <div className="items-center justify-center flex-col flex">
                <h2 className="text-xl text-gray-400 uppercase mb-4">Now in</h2>
              <div className="text-[48px]">{getWeatherIcon(weather?.current?.weather_code)}</div>
              </div>
            
            <div className="items-center justify-center flex text-3xl font-bold mt-6">
              <span className="text-6xl font-bold">{weather?.current?.temperature_2m}</span>°C
            </div>

            <div className="flex items-center justify-center space-x-4 mt-20">
              <div className="bg-sky-950 py-5 px-20 rounded-2xl uppercase flex-col flex text-gray-400">Humidity <span className="text-xl font-bold text-white">{weather?.current?.relative_humidity_2m}%</span></div>
              <div className="bg-sky-950 py-5 px-20 rounded-2xl uppercase flex-col flex text-gray-400">Wind<span className="text-xl font-bold text-white">{weather?.current?.wind_speed_10m}km/h</span></div>
              {/* <div className="bg-sky-950 py-5 px-20 rounded-2xl uppercase flex">Wind <span className="text-xl font-bold flex">{weather?.current?.wind_speed_10m} m/s</span></div> */}
              <div className="bg-sky-950 py-5 px-20 rounded-2xl uppercase flex-col flex text-gray-400">
                Apparent <span className="text-xl font-bold text-white">{weather?.current?.apparent_temperature}°C</span>
              </div>
            </div>

            {/* <div>Weather Code: {weather?.current?.weather_code}</div>
            <div>{describeWeatherCode(weather?.current?.weather_code)}</div>

            <div>icon: {getWeatherIcon(weather?.current?.weather_code)}</div> */}
          </div>
        </div>
        {/* ) : (
            ""
          )} */}
      </div>
    </>
  );
}

export default App;
