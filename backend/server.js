require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const userRoutes = require('./routes/userRoutes')
const taskRoutes = require('./routes/taskRoutes')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json()) // This must come before the routes

app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Cleaning Management System backend is running',
  })
})

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')

    app.listen(PORT, () => {
      console.log(`Backend server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
  }
}

startServer()