'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Attendance() {
  const [children, setChildren] = useState([])
  const [attendance, setAttendance] = useState({}) // { child_id: true/false }

  useEffect(() => {
    loadChildren()
  }, [])

  async function loadChildren() {
    const { data, error } = await supabase
      .from('children')
      .select('*')
      .order('name')

    if (error) console.error(error)
    else setChildren(data)
  }

  async function saveAttendance() {
    const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD

    const rows = children.map((child) => ({
      child_id: child.id,
      date: today,
      present: !!attendance[child.id],
    }))

    const { error } = await supabase
      .from('attendance')
      .upsert(rows, { onConflict: ['child_id', 'date'] })

    if (error) alert('Error saving attendance')
    else alert('Attendance saved!')
  }

  return (
    <main className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Attendance for Today</h1>

      {children.length === 0 ? (
        <p>No children added yet.</p>
      ) : (
        <ul className="space-y-2">
          {children.map((child) => (
            <li
  key={child.id}
  className="flex items-center justify-between border p-3 rounded hover:bg-gray-50 transition"
>
  <div className="flex items-center">
    <input
      type="checkbox"
      className="mr-3 w-6 h-6"
      checked={!!attendance[child.id]}
      onChange={(e) =>
        setAttendance({
          ...attendance,
          [child.id]: e.target.checked,
        })
      }
    />
    <span>
      <strong>{child.name}</strong>
      {child.age_group && (
        <span className="text-gray-500"> – {child.age_group}</span>
      )}
    </span>
  </div>
</li>
          ))}
        </ul>
      )}

      <button
  className="mt-4 w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded text-lg font-semibold transition"
>
  Save Attendance
</button>
    </main>
  )
}
