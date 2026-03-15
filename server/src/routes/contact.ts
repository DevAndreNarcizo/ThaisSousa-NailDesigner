import { Router } from 'express'
import { sendContact } from '../controllers/contactController'
import { contactLimiter } from '../middleware/rateLimiter'

const router = Router()

// POST /api/contact
router.post('/contact', contactLimiter, sendContact)

export default router
