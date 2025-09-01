'use client'

import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import { LatLngExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'

// Fix for default markers in react-leaflet
const fixLeafletIcons = () => {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  })
}

const countries = [
  { name: 'Moscow, Russia', position: [55.7558, 37.6176] as LatLngExpression, families: 12 },
  { name: 'St. Petersburg, Russia', position: [59.9311, 30.3609] as LatLngExpression, families: 8 },
  { name: 'Almaty, Kazakhstan', position: [43.2220, 76.8512] as LatLngExpression, families: 15 },
  { name: 'Tashkent, Uzbekistan', position: [41.2995, 69.2401] as LatLngExpression, families: 18 },
  { name: 'Bishkek, Kyrgyzstan', position: [42.8746, 74.5698] as LatLngExpression, families: 12 },
  { name: 'Baku, Azerbaijan', position: [40.4093, 49.8671] as LatLngExpression, families: 10 },
  { name: 'Yerevan, Armenia', position: [40.1792, 44.4991] as LatLngExpression, families: 7 },
  { name: 'Dushanbe, Tajikistan', position: [38.5598, 68.7870] as LatLngExpression, families: 6 },
]

export default function InteractiveMap() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      fixLeafletIcons()
    }
  }, [])

  return (
    <MapContainer
      center={[55.0, 60.0]}
      zoom={3}
      style={{ height: '100%', width: '100%' }}
      className="rounded-xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {countries.map((country, index) => (
        <div key={index}>
          <Circle
            center={country.position}
            radius={100000}
            pathOptions={{
              color: '#fdeb37',
              fillColor: '#fdeb37',
              fillOpacity: 0.3,
              weight: 2
            }}
          />
          <Marker position={country.position}>
            <Popup>
              <div className="text-center p-2">
                <h3 className="font-semibold text-dark-green">{country.name}</h3>
                <p className="text-morning-blue">{country.families} host families</p>
                <button className="mt-2 bg-yellow text-dark-green px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90">
                  View Families
                </button>
              </div>
            </Popup>
          </Marker>
        </div>
      ))}
    </MapContainer>
  )
}
