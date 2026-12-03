import express from 'express'
import pg from 'pg'
import path from 'node:path'

const app = express()
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const dist = path.join(import.meta.dirname, '../dist')

app.use(express.json())

app.get('/api/health', async (req, res) => {
  const { rows } = await db.query('SELECT now()')
  res.json(rows[0])
})

app.use(express.static(dist))
app.get('/{*splat}', (req, res) => res.sendFile(path.join(dist, 'index.html')))

app.listen(process.env.PORT || 3000, process.env.IP || '0.0.0.0')
