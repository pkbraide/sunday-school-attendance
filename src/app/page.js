'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [children, setChildren] = useState([])
  const [name, setName] = useState('')
  const [ageGroup, setAgeGroup] = useState('')

  // Load children from Supabase
  useEffect(() => {
    async function loadChildren() {
      const { data, error } = await supabase
        .from('children')
        .select('*')
        .order('name')

      if (error) {
        console.error(error)
      } else {
        setChildren(data)
      }
    }

    loadChildren()
  }, [])

  // Add a new child
  async function addChild(e) {
    e.preventDefault()
    if (!name) return alert('Please enter a name')

    const { data, error } = await supabase
      .from('children')
      .insert([{ name, age_group: ageGroup }])
      .select()

    if (error) {
      console.error(error)
      alert('Error adding child')
    } else {
      setName('')
      setAgeGroup('')
      // Refresh list
      setChildren([...children, ...data])
    }
  }

  return (
    <main className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 sm:mb-6space-y-2 sm:space-y-3">Sunday School Attendance</h1>

      {/* Add Child Form */}
      <form onSubmit={addChild} className="mb-4 sm:mb-6space-y-2 sm:space-y-3">
        <input
          type="text"
          placeholder="Child Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="Age Group (optional)"
          value={ageGroup}
          onChange={(e) => setAgeGroup(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          Add Child
        </button>
      </form>

      {/* Children List */}
      {children.length === 0 ? (
        <p>No children added yet.</p>
      ) : (
        <ul className="space-y-2">
          {children.map((child) => (
            <li key={child.id} className="border p-3 rounded">
              <strong>{child.name}</strong>
              {child.age_group && (
                <span className="text-gray-500"> – {child.age_group}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}



