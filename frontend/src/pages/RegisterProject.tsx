import { useState } from 'react'
import axios from 'axios'

export default function RegisterProject() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [owner, setOwner] = useState('')
  const [caps, setCaps] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const toggle = (v: string) => {
    setCaps(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v])
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await axios.post('/api/projects', { name, description, owner, capabilities: caps })
      setMessage('Project submitted for approval.')
      setName(''); setDescription(''); setOwner(''); setCaps([])
    } catch (err) {
      setMessage('Error submitting project')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-4">
      <div>
        <label className="block text-sm mb-1">Project Name</label>
        <input value={name} onChange={e => setName(e.target.value)} className="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label className="block text-sm mb-1">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border rounded px-3 py-2" rows={4} />
      </div>
      <div>
        <label className="block text-sm mb-1">Owner</label>
        <input value={owner} onChange={e => setOwner(e.target.value)} className="w-full border rounded px-3 py-2" required />
      </div>
      <div>
        <label className="block text-sm mb-2">Capabilities</label>
        <div className="grid grid-cols-2 gap-2">
          {['Analytics','AI','PowerPlatform','Data'].map(c => (
            <label key={c} className="flex items-center gap-2">
              <input type="checkbox" checked={caps.includes(c)} onChange={() => toggle(c)} /> {c}
            </label>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Submit'}</button>
        {message && <span className="text-sm text-gray-600">{message}</span>}
      </div>
    </form>
  )
}


