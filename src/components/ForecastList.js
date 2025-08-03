import React from 'react';

function ForecastList({ weather }) {
  if (!weather) return null;

  const dailyForecast = weather.list.filter(item => item.dt_txt.includes("12:00:00"));

  return (
    <div className="forecast-list">
      {dailyForecast.map((item, idx) => (
        <div key={idx} className="forecast-item">
          <p>{new Date(item.dt_txt).toDateString()}</p>
          <p>{item.weather[0].description}</p>
          <p>Temp: {item.main.temp}°C</p>
        </div>
      ))}
    </div>
  );
}

export default ForecastList;
