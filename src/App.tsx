import { useEffect, useState } from 'react'
import './App.css'

type ForecastDay = {
  date: string
  day: {
    maxtemp_c: number
    mintemp_c: number
    condition: {
      text: string
      icon: string
    }
  }
}

type WeatherData = {
  location: {
    name: string
    localtime: string
  }
  current: {
    condition: {
      text: string
      icon: string
    }
    temp_c: number
    precip_mm: number
    humidity: number
    wind_kph: number
  }
  forecast: {
    forecastday: ForecastDay[]
  }
}

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [lugar, setLugar] = useState('Mendoza')

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLugar(`${latitude},${longitude}`)
        },
        (error) => {
          console.error('Error getting location:', error)
        },
      )
    } else {
      console.error('Geolocation is not supported by this browser.')
    }
  }

  useEffect(() => {
    getLocation()
  }, [])

  useEffect(() => {
    fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=d71255908f804e75aa8230810262403&q=${lugar}&days=8`,
    )
      .then((response) => response.json())
      .then((data) => {
        setWeather(data)
      })
      .catch((error) => {
        console.error('Error fetching weather data:', error)
      })
  }, [lugar])

  if (!weather) {
    return (
      <main className="weather-shell--loading">
        <section className="weather-card loading-card">
          <p className="eyebrow">Consultando el clima</p>
          <h1>Cargando...</h1>
        </section>
      </main>
    )
  }

  const traducciones: Record<string, string> = {
    Sunny: "Soleado",
    "Partly cloudy": "Parcialmente nublado",
    Cloudy: "Nublado",
    Overcast: "Cubierto",
    Mist: "Neblina",
    Rain: "Lluvia",
    "Light rain": "Lluvia ligera",
    "Moderate rain": "Lluvia moderada",
    "Heavy rain": "Lluvia fuerte",
    Snow: "Nieve",
    Thunderstorm: "Tormenta",
    "Patchy rain nearby": "Lluvia dispersa cercana",
  };

  const traducirClima = (texto: string) => {
    return traducciones[texto] || texto;
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1)
  }

  const getDayOfWeek = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    const options: Intl.DateTimeFormatOptions = { weekday: 'long' }
    return capitalizeFirstLetter(date.toLocaleDateString('es-AR', options))
  }

  const todayForecast = weather.forecast.forecastday[0]

  return (
    <main className="weather-shell">
      <header className="mb-2 mx-4 flex items-center">
        <img src="/favicon.ico" alt="Weather Icon" className="w-8 h-8 inline-block mr-2" />
        <h3 className="text-m font-semibold text-gray-300">Arise ClimApp</h3>
      </header>
      <section className="weather-card hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Pronostico actual</p>
          <h1>{weather.location.name}</h1>
          <p className="hero-day">{getDayOfWeek(weather.location.localtime.split(' ')[0])}</p>
          <p className="hero-condition">
            {capitalizeFirstLetter(traducirClima(weather.current.condition.text))}
          </p>
        </div>

        <div className="hero-temperature">
          <div className="hero-icon-wrap">
            <img
              className="hero-icon"
              src={`https:${weather.current.condition.icon}`}
              alt={weather.current.condition.text}
            />
          </div>
          <div>
            <p className="temperature-value">{weather.current.temp_c}°C</p>
            <p className="temperature-range">
              Max {todayForecast.day.maxtemp_c}° / Min {todayForecast.day.mintemp_c}°
            </p>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <article className="weather-card stat-card">
          <p className="stat-label">Precipitacion</p>
          <h2>{weather.current.precip_mm} mm</h2>
        </article>
        <article className="weather-card stat-card">
          <p className="stat-label">Humedad</p>
          <h2>{weather.current.humidity}%</h2>
        </article>
        <article className="weather-card stat-card">
          <p className="stat-label">Viento</p>
          <h2>{weather.current.wind_kph} km/h</h2>
        </article>
      </section>

      <section className="forecast-section">
        <div className="section-heading">
          <p className="eyebrow">Proximos dias</p>
          <h2>Pronostico semanal</h2>
        </div>

        <div className="forecast-grid">
          {weather.forecast.forecastday.slice(1).map((day: ForecastDay) => (
            <article key={day.date} className="weather-card forecast-card">
              <p className="forecast-day">{getDayOfWeek(day.date)}</p>
              <img
                className="forecast-icon"
                src={`https:${day.day.condition.icon}`}
                alt={day.day.condition.text}
              />
              <p className="forecast-condition">
                {capitalizeFirstLetter(traducirClima(day.day.condition.text))}
              </p>
              <p className="forecast-range">
                {day.day.maxtemp_c}°C <span>|</span> {day.day.mintemp_c}°C
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
