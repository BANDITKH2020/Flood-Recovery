'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/utils/supabase'
import { RequestData } from '@/types'
import dynamic from 'next/dynamic'

// Dynamic import Map component (สำคัญมากสำหรับ Leaflet ใน Next.js)
const MapWithNoSSR = dynamic(() => import('@/components/Map'), { 
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center bg-gray-100">กำลังโหลดแผนที่...</div>
})

export default function VolunteerDashboard() {
  // กำหนด Type ให้ state เป็น Array ของ RequestData
  const [requests, setRequests] = useState<RequestData[]>([])

  useEffect(() => {
    const fetchRequests = async () => {
      // Supabase จะคืนค่า data มา แต่เราต้องบอก TS ว่าหน้าตามันคือ RequestData
      let { data, error } = await supabase
        .from('requests')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false })
      
      if (data) {
        setRequests(data as RequestData[])
      }
      if (error) console.error(error)
    }

    fetchRequests()
  }, [])

  return (
    <div className="h-screen flex flex-col">
      <header className="p-4 bg-green-600 text-white flex justify-between items-center shadow-md z-10">
        <h1 className="font-bold text-lg">อาสาฟื้นฟู (Flood Recovery)</h1>
        <span className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-bold">
          รอความช่วยเหลือ: {requests.length} จุด
        </span>
      </header>
      
      {/* Map Container */}
      <div className="flex-1 relative z-0">
         <MapWithNoSSR requests={requests} />
      </div>
      
      {/* List Container (Mobile friendly) */}
      <div className="h-1/3 overflow-y-auto bg-white p-4 border-t-2 border-gray-200">
        <h2 className="font-bold mb-2 text-gray-700">รายการล่าสุด</h2>
        {requests.length === 0 ? (
          <p className="text-gray-500 text-center mt-4">ไม่มีรายการขอความช่วยเหลือ</p>
        ) : (
          requests.map(req => (
            <div key={req.id} className="border-b py-3 flex justify-between items-start">
              <div>
                <div className="font-bold text-red-600 text-sm">{req.request_type}</div>
                <div className="text-sm text-gray-800">{req.description || '-'}</div>
                <div className="text-xs text-gray-500 mt-1">ติดต่อ: {req.contact_name}</div>
              </div>
              <a href={`tel:${req.contact_phone}`} className="text-blue-500 text-2xl">📞</a>
            </div>
          ))
        )}
      </div>
    </div>
  )
}