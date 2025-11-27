'use client'
import { useState, useEffect, FormEvent } from 'react'
import { supabase } from '@/utils/supabase'

interface Location {
  lat: number;
  lng: number;
}

export default function RequestPage() {
  const [form, setForm] = useState({ name: '', phone: '', desc: '', type: 'lacking_manpower' })
  const [location, setLocation] = useState<Location | null>(null)
  const [loading, setLoading] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        },
        (err) => {
          console.error(err)
          setStatusMsg('ไม่สามารถระบุตำแหน่งได้ กรุณาเปิด GPS')
        }
      )
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!location) return alert('กรุณารอการระบุพิกัด GPS สักครู่...')
    
    setLoading(true)
    const { error } = await supabase.from('requests').insert({
      contact_name: form.name,
      contact_phone: form.phone,
      description: form.desc,
      request_type: form.type,
      lat: location.lat,
      lng: location.lng,
      status: 'pending'
    })

    if (error) {
      alert('Error: ' + error.message)
    } else {
      alert('ส่งข้อมูลสำเร็จ! ขอบคุณครับ')
      setForm({ name: '', phone: '', desc: '', type: 'lacking_manpower' }) // Reset form
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-900">แจ้งขอความช่วยเหลือ</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">ชื่อผู้ติดต่อ</label>
            <input 
              type="text"
              className="mt-1 block w-full border border-gray-300 p-2 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">เบอร์โทรศัพท์</label>
            <input 
              type="tel"
              className="mt-1 block w-full border border-gray-300 p-2 rounded-md shadow-sm"
              value={form.phone}
              onChange={e => setForm({...form, phone: e.target.value})} 
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">ประเภทความช่วยเหลือ</label>
            <select 
              className="mt-1 block w-full border border-gray-300 p-2 rounded-md shadow-sm bg-white"
              value={form.type}
              onChange={e => setForm({...form, type: e.target.value})}
            >
              <option value="lacking_manpower">ต้องการแรงงาน (ล้าง/ยกของ)</option>
              <option value="need_technician">ต้องการช่าง (ไฟ/ประปา)</option>
              <option value="trash_pickup">ต้องการรถขนขยะ</option>
              <option value="supplies">ต้องการถุงยังชีพ/อาหาร</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">รายละเอียดเพิ่มเติม</label>
            <textarea 
              placeholder="เช่น น้ำลดแล้วแต่โคลนสูง, ปลั๊กไฟจมน้ำ" 
              className="mt-1 block w-full border border-gray-300 p-2 rounded-md shadow-sm h-24"
              value={form.desc}
              onChange={e => setForm({...form, desc: e.target.value})}
            />
          </div>
          
          <div className={`p-3 rounded text-sm text-center ${location ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
            {location ? `📍 พิกัดพร้อม: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : '🛰️ กำลังค้นหาพิกัด GPS...'}
            {statusMsg && <div className="text-red-500 text-xs mt-1">{statusMsg}</div>}
          </div>

          <button 
            type="submit"
            disabled={loading || !location}
            className="w-full bg-blue-600 text-white p-3 rounded-md font-bold hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'กำลังส่งข้อมูล...' : 'ส่งคำขอความช่วยเหลือ'}
          </button>
        </form>
      </div>
    </div>
  )
}