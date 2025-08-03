import React from 'react';

function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="weather-card">
      <h2>{weather.city.name}</h2>
      <p>{weather.list[0].weather[0].description}</p>
      <p>Temp: {weather.list[0].main.temp}°C</p>
      <p>Humidity: {weather.list[0].main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
