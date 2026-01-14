'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function History() {
  const [children, setChildren] = useState([])
  const [attendance, setAttendance] = useState({}) // { child_id: [{date, present}] }

  useEffect(() => {
    loadChildren()
  }, [])

  async function loadChildren() {
    // Load all children
    const { data: kids, error: kidsError } = await supabase
      .from('children')
      .select('*')
      .order('name')

    if (kidsError) return console.error(kidsError)
    setChildren(kids)

    // Load all attendance
    const { data: att, error: attError } = await supabase
      .from('attendance')
      .select('*')

    if (attError) return console.error(attError)

    // Organize by child_id
    const attByChild = {}
    kids.forEach((kid) => {
      attByChild[kid.id] = att.filter((a) => a.child_id === kid.id)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    })

    setAttendance(attByChild)
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Attendance History</h1>

      {children.length === 0 ? (
        <p>No children added yet.</p>
      ) : (
        <div className="space-y-6">
          {children.map((child) => (
            <div key={child.id} className="border p-4 rounded">
              <strong className="text-lg">{child.name}</strong>
              {child.age_group && (
                <span className="text-gray-500"> – {child.age_group}</span>
              )}

              {attendance[child.id] && attendance[child.id].length > 0 ? (
                <ul className="mt-2 list-disc list-inside">
                  {attendance[child.id].map((att) => (
                    <li key={att.id}>
                      {att.date} – {att.present ? 'Present ✅' : 'Absent ❌'}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-gray-500">No attendance recorded yet.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
