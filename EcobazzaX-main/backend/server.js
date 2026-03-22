import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import { verifyConnection } from './config/db.js'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import aiRoutes from './routes/aiRoutes.js'   // ⭐ NEW ROUTE

import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

dotenv.config()

async function startServer() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.use('/api', healthRoutes)
  app.use('/api', authRoutes)
  app.use('/api', cartRoutes)
  app.use('/api', orderRoutes)
  app.use('/api', profileRoutes)
  app.use('/api', adminRoutes)

  // ⭐ AI API ROUTES (Prediction + Recommendation)
  app.use('/api', aiRoutes)

  app.use(notFoundHandler)
  app.use(errorHandler)

  const port = process.env.PORT || 5000

  try {
    await verifyConnection()
    console.log('MySQL connection established successfully.')
  } catch (err) {
    console.error('Failed to connect to MySQL:', err.message)
    
  }

  app.listen(port, () => {
    console.log(`Backend server listening on port ${port}`)
  })
}

startServer().catch((err) => {
  console.error('Unexpected error while starting the server:', err)
  process.exit(1)
})