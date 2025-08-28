import { useEffect, useState } from 'react'
import axios from 'axios'

type Project = {
  id: string
  name: string
  owner: string
  capabilities: string[]
  status: string
}

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [capability, setCapability] = useState<string>('all')

  useEffect(() => {
    axios.get('/api/projects').then(r => setProjects(r.data || [])).catch(() => setProjects([]))
  }, [])

  const filtered = capability === 'all' ? projects : projects.filter(p => p.capabilities.includes(capability))

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <label className="text-sm">Filter by capability:</label>
        <select value={capability} onChange={e => setCapability(e.target.value)} className="border rounded px-2 py-1">
          <option value="all">All</option>
          <option value="Analytics">Analytics</option>
          <option value="AI">Artificial Intelligence</option>
          <option value="PowerPlatform">Power Platform</option>
          <option value="Data">Data</option>
        </select>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="border rounded p-4">
            <div className="flex justify-between">
              <h3 className="font-semibold">{p.name}</h3>
              <span className="text-sm">{p.status}</span>
            </div>
            <div className="text-sm text-gray-600">Owner: {p.owner}</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.capabilities.map(c => (
                <span key={c} className="text-xs bg-ecoyellow/80 px-2 py-1 rounded">{c}</span>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-gray-500">No projects yet.</div>}
      </div>
    </div>
  )
}


