import express from 'express'
import { Pool } from 'pg'
import { hash, verify } from '@node-rs/argon2'

const app = express()
app.use(express.json())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

// Créer la table au démarrage avec retry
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
      console.log('Base de données initialisée')
      return
    } catch (err) {
           console.log(`Tentative ${i + 1}/10 - DB pas prête, attente 3s...`)