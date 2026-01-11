'use client'

import { useEffect, useState } from 'react'
import { tasksAPI } from '@/lib/api'
import toast from 'react-hot-toast'

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      const response = await tasksAPI.getAll()
      setTasks(response.data)
    } catch {
      toast.error('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">My Tasks</h1>
      {tasks.map(task => (
        <div key={task.id} className="card">
          {task.title}
        </div>
      ))}
    </div>
  )
}
