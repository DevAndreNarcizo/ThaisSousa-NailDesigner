import rateLimit from 'express-rate-limit'

export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Muitas tentativas. Por favor, aguarde 15 minutos antes de tentar novamente.',
  },
  skip: (_req) => process.env.NODE_ENV === 'test',
})
