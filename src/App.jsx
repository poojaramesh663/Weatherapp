import React, { useState } from "react";
import { FaSearch, FaWind, FaTint } from "react-icons/fa";

function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = "e7c1aa22eb94a1c2713bcba4e02ce785";

  const citySearch = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404" || data.cod === 404) {
        alert("Entered city not found");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (error) {
      alert("Error fetching weather");
      console.error(error);
    }
  };

  const Back = () => {
    setWeather(null);
    setCity("");
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
      {!weather ? (
        
        <div
          className="p-5 rounded-4 shadow text-center bg-white border"
          style={{ width: "90%", maxWidth: "400px" }}
        >
          <h2 className="mb-4 fw-bold text-primary">🌤 WeatherNow</h2>
          <input
            type="text"
            className="form-control mb-3 text-center"
            placeholder="Enter City Name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn btn-primary w-100" onClick={citySearch}>
            <FaSearch className="me-2" />
            Search
          </button>
        </div>
      ) : (
        
        <div
          className="card text-dark p-4 shadow border-0"
          style={{
            width: "22rem",
            borderRadius: "15px",
            backgroundColor: "#f8f9fa",
          }}
        >
          <div className="text-center mb-3">
            <h2 className="fw-bold text-primary">{weather.name}</h2>
            <h6 className="text-capitalize mb-3 text-secondary">
              {weather.weather[0].description}
            </h6>
            <h1 className="display-4 fw-bold">{Math.round(weather.main.temp)}°C</h1>
          </div>

          <div className="d-flex justify-content-between px-3 mb-3">
            <div className="text-secondary">
              <FaTint className="me-2 text-primary" />
              {weather.main.humidity}% <small>Humidity</small>
            </div>
            <div className="text-secondary">
              <FaWind className="me-2 text-primary" />
              {weather.wind.speed} km/h <small>Wind</small>
            </div>
          </div>

          <button className="btn btn-outline-primary w-100" onClick={Back}>
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}

export default WeatherCard;
