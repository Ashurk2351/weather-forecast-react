import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "YOUR_API_KEY_HERE"; // put your real API key

  const getWeather = async () => {
    if (!city) return;

    setError("");
    setWeather(null);

    try {
      const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${"ba84b962aa1a530cf8ca6ac7d88baa86"}`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found. Please try again.");
        return;
      }

      setWeather(data);
    } catch (err) {
      setError("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4 w-100" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-3">🌤 Weather Forecast</h3>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={getWeather}>
          Get Weather
        </button>

        {error && (
          <p className="text-danger text-center mt-3">{error}</p>
        )}

        {weather && (
          <div className="mt-4 text-center">
            <h4>{weather.name}</h4>
            <p>🌡 {weather.main.temp} °C</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>☁ {weather.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;