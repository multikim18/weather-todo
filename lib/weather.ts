export interface WeatherData {
  date: string
  tempMax: number
  tempMin: number
  weatherCode: number
  description: string
  emoji: string
}

const WMO_CODES: Record<number, { description: string; emoji: string }> = {
  0: { description: '맑음', emoji: '☀️' },
  1: { description: '대체로 맑음', emoji: '🌤️' },
  2: { description: '부분 흐림', emoji: '⛅' },
  3: { description: '흐림', emoji: '☁️' },
  45: { description: '안개', emoji: '🌫️' },
  48: { description: '안개', emoji: '🌫️' },
  51: { description: '가벼운 이슬비', emoji: '🌦️' },
  53: { description: '이슬비', emoji: '🌦️' },
  55: { description: '강한 이슬비', emoji: '🌧️' },
  61: { description: '가벼운 비', emoji: '🌧️' },
  63: { description: '비', emoji: '🌧️' },
  65: { description: '강한 비', emoji: '🌧️' },
  71: { description: '가벼운 눈', emoji: '🌨️' },
  73: { description: '눈', emoji: '❄️' },
  75: { description: '강한 눈', emoji: '❄️' },
  80: { description: '소나기', emoji: '🌦️' },
  81: { description: '소나기', emoji: '🌧️' },
  82: { description: '강한 소나기', emoji: '⛈️' },
  95: { description: '뇌우', emoji: '⛈️' },
  99: { description: '강한 뇌우', emoji: '⛈️' },
}

function getWeatherInfo(code: number) {
  return WMO_CODES[code] ?? { description: '알 수 없음', emoji: '🌡️' }
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData[]> {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', String(lat))
  url.searchParams.set('longitude', String(lon))
  url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,weathercode')
  url.searchParams.set('timezone', 'auto')
  url.searchParams.set('forecast_days', '2')

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('날씨 데이터를 가져올 수 없습니다')

  const data = await res.json()
  const { time, temperature_2m_max, temperature_2m_min, weathercode } = data.daily

  return time.map((date: string, i: number) => {
    const info = getWeatherInfo(weathercode[i])
    return {
      date,
      tempMax: Math.round(temperature_2m_max[i]),
      tempMin: Math.round(temperature_2m_min[i]),
      weatherCode: weathercode[i],
      ...info,
    }
  })
}
