import React, { useState } from "react";
import "./App.css";

const apiKey = "790ad21760ba79a2098ec70953038155";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [icon, setIcon] = useState("images/clouds.png");

  const checkweather = async (cityName) => {
    try {
      const response = await fetch(
        apiUrl + encodeURIComponent(cityName) + `&appid=${apiKey}`
      );
      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeatherData(data);
      setError(null);

      switch (data.weather[0].main) {
        case "Clouds":
          setIcon("images/clouds.png");
          break;
        case "Clear":
          setIcon("images/clear.png");
          break;
        case "Rain":
          setIcon("images/rain.png");
          break;
        case "Drizzle":
          setIcon("images/drizzle.png");
          break;
        case "Mist":
          setIcon("images/mist.png");
          break;
        default:
          setIcon("images/clouds.png");
      }
    } catch (err) {
      setWeatherData(null);
      setError(err.message === "City not found" ? "INVALID CITY NAME" : "Network Error");
    }
  };

  const handleSearch = () => {
    if (city.trim() === "") {
      alert("Please enter a city name!");
      return;
    }
    checkweather(city);
  };

  return (
    <div className="card">
      <div className="search">
        <input
          type="text"
          placeholder="Enter City Name"
          spellCheck="false"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleSearch}>
          <img src="images/search.png" alt="" />
        </button>
      </div>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {weatherData && (
        <div className="weather" style={{ display: "block" }}>
          <img src={icon} alt="" className="weather-icon" />
          <h1 className="temp">{Math.round(weatherData.main.temp)}°C</h1>
          <h2 className="city">{weatherData.name}</h2>
          <div className="details">
            <div className="col">
              <div>
                <img src="images/humidity.png" alt="" />
                <p className="humidity">{weatherData.main.humidity}%</p>
                <p>humidity</p>
              </div>
            </div>
            <div className="col">
              <div>
                <img src="images/wind.png" alt="" />
                <p className="wind">{weatherData.wind.speed} Kmph</p>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}