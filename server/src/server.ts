import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import contactRoutes from './routes/contact'

const app = express()
const PORT = process.env.PORT ?? 3001

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL ?? 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)

// Body Parser
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api', contactRoutes)

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' })
})

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Server Error]', err.message)
  res.status(500).json({ error: 'Erro interno do servidor' })
})

app.listen(PORT, () => {
  console.log(`\n🌸 Server rodando na porta ${PORT}`)
  console.log(`   Health: http://localhost:${PORT}/health\n`)
})
