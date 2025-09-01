'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { LatLngExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'

interface Family {
  id: number
  name: string
  location: string
  rating: number
  price: number
  specialties: string[]
}

interface DashboardMapProps {
  families: Family[]
}

const fixLeafletIcons = () => {
  if (typeof window !== 'undefined') {
    delete (L.Icon.Default.prototype as any)._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    })
  }
}

const getCoordinates = (location: string): LatLngExpression => {
  const coordinates: { [key: string]: LatLngExpression } = {
    'Moscow, Russia': [55.7558, 37.6176],
    'Almaty, Kazakhstan': [43.2220, 76.8512],
    'Samarkand, Uzbekistan': [39.6270, 66.9750],
  }
  return coordinates[location] || [55.0, 60.0]
}

export default function DashboardMap({ families }: DashboardMapProps) {
  useEffect(() => {
    fixLeafletIcons()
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
      
      {families.map((family) => (
        <Marker key={family.id} position={getCoordinates(family.location)}>
          <Popup>
            <div className="text-center p-2 min-w-[200px]">
              <h3 className="font-semibold text-dark-green mb-2">{family.name}</h3>
              <p className="text-morning-blue text-sm mb-2">{family.location}</p>
              <div className="flex items-center justify-center gap-1 mb-2">
                <span className="text-yellow">★</span>
                <span className="text-dark-green font-medium">{family.rating}</span>
              </div>
              <div className="text-lg font-bold text-dark-green mb-3">${family.price}/night</div>
              <button className="bg-yellow text-dark-green px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 w-full">
                View Details
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
