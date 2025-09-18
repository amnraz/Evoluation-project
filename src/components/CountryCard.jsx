import { Link } from 'react-router-dom'

function CountryCard({ name, population, region, capital, flag }) {
  return (
    <Link to={`/country/${name.common} `} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        border: '1px solid #ccc',
        borderRadius: '10px',
        padding: '1rem',
        width: '200px',
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        cursor: 'pointer',
      }}>
        <img src={flag} alt={`${name.common} flag`} style={{ width: '100%', borderRadius: '5px' }} />
        <h3>{name.common}</h3>
        <p><b>Population:</b> {population.toLocaleString()}</p>
        <p><b>Region:</b> {region}</p>
        <p><b>Capital:</b> {capital ? capital[0] : 'N/A'}</p>
      </div>
    </Link>
  )
}

export default CountryCard