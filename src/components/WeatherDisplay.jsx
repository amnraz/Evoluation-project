// WeatherDisplay.jsx
import React from 'react';

// React.memo prevents unnecessary re-renders if props haven't changed.
// This improves performance for presentational components like this one.
const WeatherDisplay = React.memo(({ data, loading, error }) => {
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!data) return null;

  const {
    name,
    main: { temp },
    weather,
  } = data;

  return (
    <div>
      <h2>{name}</h2>
      <p>Temperature: {temp}°C</p>
      <p>Condition: {weather[0].main}</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt={weather[0].description}
      />
    </div>
  );
});

export default WeatherDisplay;
