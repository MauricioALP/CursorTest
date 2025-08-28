import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { createPool } from './sqlPool'
import { requireJwt } from './requireJwt'

const app = express()
app.use(cors())
app.use(express.json())

// Health
app.get('/api/health', (_req, res) => res.json({ ok: true }))

// Public route during development. In production, enable requireJwt on all.
// app.use(requireJwt)

app.get('/api/projects', async (_req, res) => {
  try {
    const pool = await createPool()
    const result = await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Projects]') AND type in (N'U'))
      BEGIN
        CREATE TABLE [dbo].[Projects](
          [Id] UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
          [Name] NVARCHAR(200) NOT NULL,
          [Description] NVARCHAR(MAX) NULL,
          [Owner] NVARCHAR(200) NOT NULL,
          [Capabilities] NVARCHAR(400) NOT NULL,
          [Status] NVARCHAR(50) NOT NULL DEFAULT('Pending'),
          CONSTRAINT [PK_Projects] PRIMARY KEY CLUSTERED ([Id] ASC)
        )
      END;
      SELECT CONVERT(varchar(36), Id) as id, Name as name, [Owner] as owner, Status as status, Capabilities as capabilities from [dbo].[Projects]
    `)
    const rows = result.recordset.map(r => ({
      id: r.id,
      name: r.name,
      owner: r.owner,
      status: r.status,
      capabilities: String(r.capabilities).split(',').filter(Boolean)
    }))
    res.json(rows)
  } catch (e) {
    res.status(500).json({ error: 'DB_ERROR' })
  }
})

app.post('/api/projects', async (req, res) => {
  const { name, description, owner, capabilities } = req.body || {}
  if (!name || !owner) return res.status(400).json({ error: 'name_owner_required' })

  try {
    const pool = await createPool()
    const caps = Array.isArray(capabilities) ? capabilities.join(',') : ''
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Projects]') AND type in (N'U'))
      BEGIN
        CREATE TABLE [dbo].[Projects](
          [Id] UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
          [Name] NVARCHAR(200) NOT NULL,
          [Description] NVARCHAR(MAX) NULL,
          [Owner] NVARCHAR(200) NOT NULL,
          [Capabilities] NVARCHAR(400) NOT NULL,
          [Status] NVARCHAR(50) NOT NULL DEFAULT('Pending'),
          CONSTRAINT [PK_Projects] PRIMARY KEY CLUSTERED ([Id] ASC)
        )
      END;
      INSERT INTO [dbo].[Projects] ([Name],[Description],[Owner],[Capabilities]) VALUES (
        ${"'" + String(name).replace(/'/g, "''") + "'"},
        ${description ? "'" + String(description).replace(/'/g, "''") + "'" : 'NULL'},
        ${"'" + String(owner).replace(/'/g, "''") + "'"},
        ${"'" + caps.replace(/'/g, "''") + "'"}
      )
    `)

    // Trigger capability-specific workflow stubs (async/no-op)
    // TODO: integrate with Logic Apps/Power Automate or internal services

    res.status(201).json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: 'DB_ERROR' })
  }
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`API listening on :${port}`)
})


