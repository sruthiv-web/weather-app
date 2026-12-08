
import { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [forecast, setForecast] = useState([]);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  async function handleSearch() {
    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      setForecast([]);
      return;
    }

    try {
      setError("");
      setWeather(null);
      setForecast([]);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "City not found");
      }

      setWeather(data);

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`
      );

      const forecastData = await forecastResponse.json();

      if (!forecastResponse.ok) {
        throw new Error(
          forecastData.message || "Forecast data not available"
        );
      }

      console.log("Forecast data:", forecastData);
      console.log("Forecast list:", forecastData.list);

      setForecast(forecastData.list);

    } catch (error) {
      setError(error.message);
      setWeather(null);
      setForecast([]);
    }
  }
    const dailyForecast = forecast.filter((item) => {
  return item.dt_txt.includes("12:00:00");
});
  

  return (
    <div className="weather-container">

      <h1>Weather App</h1>
      <p>Check the weather in your city</p>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => {
          setCity(e.target.value);
          setWeather(null);
          setForecast([]);
          setError("");
        }}
     
      onKeyDown={(e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
}}
 />

      <button onClick={handleSearch}>
        Search
      </button>

      {weather && (
        <div className="weather-info">

          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Weather icon"
          />

          <p>Temperature: {weather.main.temp} °C</p>
          <p>Weather: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind Speed: {weather.wind.speed} m/s</p>

          
{dailyForecast.length > 0 && (
  <div className="forecast-container">
    <h3>5-Day Forecast</h3>

    <div className="forecast-list">
      {dailyForecast.map((item) => (
        <div className="forecast-card" key={item.dt}>
      <p className="forecast-day">
  {new Date(item.dt_txt).toLocaleDateString("en-IN", {
    weekday: "short"
  })}
</p>
           <p className="forecast-date">
            {new Date(item.dt_txt).getDate()}
          </p>

          <img
            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
            alt="Weather icon"
          />

          <h4>{Math.round(item.main.temp)}°C</h4>

          <p className="forecast-description">
            {item.weather[0].description}</p>
        </div>
      ))}
    </div>
  </div>
)}

        </div>
      )}
      {error && (
        <p className="error">{error}</p>
      )}

    </div>
  );
}

export default App;
