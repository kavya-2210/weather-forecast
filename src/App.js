import React, { useState } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async (city) => {
    const apiKey = process.env.REACT_APP_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(url);
      setWeatherData(response.data);
    } catch (err) {
      alert("City not found!");
      setWeatherData(null);
    }
  };

  return (
    <div className="App">
      <h1>Weather Forecast App</h1>
      <SearchBar onSearch={handleSearch} />
      <WeatherCard weather={weatherData} />
      <ForecastList weather={weatherData} />
    </div>
  );
}

export default App;
