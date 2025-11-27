'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect } from 'react'
import { RequestData } from '@/types' // Import Type เข้ามาใช้

// Interface สำหรับ Props
interface MapProps {
  requests: RequestData[];
}

const Map = ({ requests }: MapProps) => {

  useEffect(() => {
    // แก้ Bug icon ของ Leaflet
    // @ts-ignore
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, [])

  // พิกัดเริ่มต้น (ภาคใต้)
  const defaultCenter: [number, number] = [8.4326, 99.9626]

  return (
    <MapContainer center={defaultCenter} zoom={8} scrollWheelZoom={true} className="h-full w-full z-0">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {requests.map((req) => (
        <Marker key={req.id} position={[req.lat, req.lng]}>
          <Popup>
            <div className="text-sm">
              <h3 className="font-bold text-base mb-1">
                {req.request_type === 'lacking_manpower' ? '👷 ต้องการแรงงาน' : 
                 req.request_type === 'need_technician' ? '🔌 ต้องการช่าง' : '🚛 ขนขยะ/อื่นๆ'}
              </h3>
              <p className="mb-2 text-gray-600">{req.description}</p>
              <div className="flex flex-col gap-2">
                <a 
                    href={`tel:${req.contact_phone}`} 
                    className="bg-green-500 text-white px-3 py-1 rounded flex-1 text-center"
                >
                    📞 โทรเลย
                </a>

                <button
                    onClick={() => {
                    navigator.clipboard.writeText(req.contact_phone)
                    alert('คัดลอกเบอร์โทรแล้ว: ' + req.contact_phone)
                    }}
                    className="bg-gray-200 text-gray-700 px-3 py-1 rounded"
                    title="คัดลอกเบอร์โทร"
                >
                    📋
                </button>

                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${req.lat},${req.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 text-white px-3 py-1 rounded text-center block hover:bg-blue-600"
                >
                  📍 นำทาง (Google Maps)
                </a>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

export default Map