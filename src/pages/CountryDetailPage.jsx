import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

function CountryDetailPage() {
  const { countryName } = useParams()
  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then(res => {
        setCountry(res.data[0])
        setLoading(false)
      })
      .catch(() => {
        setError('Country not found')
        setLoading(false)
      })
  }, [countryName])

  if (loading) return <h2 style={{ textAlign: 'center' }}>Loading...</h2>
  if (error) return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>

  return (
    <div style={{ padding: '2rem' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>⬅ Back</Link>
      <h2>{country.name.common}</h2>
      <img src={country.flags.png} alt="flag" style={{ width: '200px', margin: '1rem 0' }} />
      <p><b>Native Name:</b> {Object.values(country.name.nativeName || {})[0]?.common}</p>
      <p><b>Sub Region:</b> {country.subregion}</p>
      <p><b>Top Level Domain:</b> {country.tld?.join(', ')}</p>
      <p><b>Currencies:</b> {country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'}</p>
      <p><b>Languages:</b> {country.languages ? Object.values(country.languages).join(', ') : 'N/A'}</p>
    </div>
  )
}

export default CountryDetailPage