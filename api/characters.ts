import type { VercelRequest, VercelResponse } from '@vercel/node'
import { readFileSync } from 'fs'
import { join } from 'path'

interface Character {
  id: string
  name: string
  location: string
  health: string
  power: number
}

interface Database {
  characters: Character[]
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const dbPath = join(process.cwd(), 'db.json')
    const data = readFileSync(dbPath, 'utf-8')
    const db: Database = JSON.parse(data)
    
    return res.status(200).json(db.characters)
  } catch (error) {
    console.error('Error reading database:', error)
    return res.status(500).json({ error: 'Failed to load characters' })
  }
}
