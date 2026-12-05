import express from 'express'
import { Pool } from 'pg'
import { verify } from '@node-rs/argon2'

const app = express()
app.use(express.json())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

const initDb = async () => {
  for (let i = 0; i < 10; i++) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS app_user (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          full_name VARCHAR(255),
          password_hash TEXT NOT NULL,
          role VARCHAR(50) DEFAULT 'user'
        )
      `)
      console.log('Base de donnees initialisee')
      return
    } catch (err) {
      console.log('DB pas prete, attente 3s...')
      await new Promise(r => setTimeout(r, 3000))
    }
  }
}

initDb()

app.post('/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const result = await pool.query('SELECT * FROM app_user WHERE email = $1', [email])
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Utilisateur non trouve' })
    }
    const user = result.rows[0]
    const valid = await verify(user.password_hash, password)
    if (!valid) {
      return res.status(401).json({ error: 'Mot de passe incorrect' })
    }
    res.json({ message: 'Connexion reussie', role: user.role })
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(3000, () => {
  console.log('Serveur demarre sur le port 3000')
})