import { useEffect, useState } from 'react'
import axios from 'axios'
import CountryCard from '../components/CountryCard'

function HomePage() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('https://restcountries.com/v3.1/region/europe')
      .then(res => {
        setCountries(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to fetch countries')
        setLoading(false)
      })
  }, [])

  if (loading) return <h2 style={{ textAlign: 'center' }}>Loading...</h2>
  if (error) return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '1rem',
      padding: '2rem'
    }}>
      {countries.map(country => (
        <CountryCard
          key={country.cca3}
          name={country.name}
          population={country.population}
          region={country.region}
          capital={country.capital}
          flag={country.flags.png}
        />
      ))}
    </div>
  )
}

export default HomePage