'use client'

import { useEffect, useState } from 'react'
import { fetchWeather, WeatherData } from '@/lib/weather'

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const data = await fetchWeather(pos.coords.latitude, pos.coords.longitude)
          setWeather(data)
        } catch {
          setError('날씨를 불러올 수 없습니다')
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('위치 정보를 허용해 주세요')
        setLoading(false)
      }
    )
  }, [])

  const labels = ['오늘', '내일']

  if (loading) return <div className="text-gray-400 text-sm">날씨 불러오는 중...</div>
  if (error) return <div className="text-red-400 text-sm">{error}</div>

  return (
    <div className="space-y-3">
      {weather.map((w, i) => (
        <div key={w.date} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="text-xs text-gray-400 mb-1">{labels[i]}</div>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{w.emoji}</span>
            <div>
              <div className="text-lg font-semibold text-gray-800">{w.description}</div>
              <div className="text-sm text-gray-500">
                최고 {w.tempMax}° / 최저 {w.tempMin}°
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
