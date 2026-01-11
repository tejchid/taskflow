'use client'

import { useEffect, useState } from 'react'
import { analyticsAPI } from '@/lib/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

export default function DashboardPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      const response = await analyticsAPI.getDashboard()
      setData(response.data)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!data) return <div>Failed to load</div>

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600">Total Projects</p>
          <p className="text-3xl font-bold">{data.stats.total_projects}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600">Total Tasks</p>
          <p className="text-3xl font-bold">{data.stats.total_tasks}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600">In Progress</p>
          <p className="text-3xl font-bold">{data.stats.tasks_in_progress}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Task Activity (Last 7 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.task_trends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickFormatter={d => format(new Date(d), 'MM/dd')} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="created" stroke="#0ea5e9" />
            <Line type="monotone" dataKey="completed" stroke="#10b981" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
