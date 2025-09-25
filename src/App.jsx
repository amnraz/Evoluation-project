import { useState } from 'react';
import useFetch from './hooks/useFetch';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';

const API_KEY = 'a3d307610195843e9d5a0912c17cd78d';

const App = () => {
  const [city, setCity] = useState('');


  const url = city
    ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    : null;

  const { data, loading, error } = useFetch(url);

  return (
    <div style={{ padding: '1rem', fontFamily: 'Arial' }}>
      <h1>Weather App</h1>
      <SearchBar onSearch={setCity} />
      <WeatherDisplay data={data} loading={loading} error={error} />
    </div>
  );
};

export default App;
