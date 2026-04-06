import express from 'express'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'
import tasksRouter from './routes/tasks.js'
import { authMiddleware } from './middleware/auth.js'

dotenv.config()
const app =  express()

const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/health', (req, res) => {
    res.json({status: 'ok'})
})

app.use('/auth', authRouter)
app.use('/tasks', authMiddleware, tasksRouter)

app.listen(PORT, ()=>console.log(`Server is up on port ${PORT}`))
