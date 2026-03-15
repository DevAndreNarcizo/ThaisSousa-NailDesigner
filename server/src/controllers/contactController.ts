import type { Request, Response } from 'express'
import nodemailer from 'nodemailer'

interface ContactBody {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

function validateBody(body: Partial<ContactBody>): body is ContactBody {
  const { name, email, phone, service, message } = body
  if (!name?.trim() || !email?.trim() || !phone?.trim() || !service?.trim() || !message?.trim()) {
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

function buildEmailHtml(data: ContactBody): string {
  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Lato', Arial, sans-serif; background: #FDFAF7; margin: 0; padding: 0; }
        .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #C9A97A 0%, #D4A5A5 100%); padding: 32px 40px; }
        .header h1 { color: white; font-size: 22px; margin: 0; font-family: Georgia, serif; }
        .header p { color: rgba(255,255,255,0.8); font-size: 13px; margin: 4px 0 0; }
        .body { padding: 32px 40px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #C9A97A; font-weight: bold; margin-bottom: 4px; }
        .value { font-size: 15px; color: #1A1A1A; line-height: 1.5; }
        .message-box { background: #F5EEE6; border-left: 3px solid #C9A97A; padding: 16px; border-radius: 0 8px 8px 0; }
        .footer { background: #1A1A1A; padding: 20px 40px; text-align: center; }
        .footer p { color: rgba(255,255,255,0.4); font-size: 12px; margin: 0; }
        .divider { border: none; border-top: 1px solid #F5EEE6; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Nova mensagem de agendamento 💅</h1>
          <p>Recebida pelo site Thais Sousa · Nail Designer</p>
        </div>
        <div class="body">
          <div class="field">
            <div class="label">Nome</div>
            <div class="value">${escapeHtml(data.name)}</div>
          </div>
          <hr class="divider">
          <div class="field">
            <div class="label">E-mail</div>
            <div class="value"><a href="mailto:${escapeHtml(data.email)}" style="color:#C9A97A;">${escapeHtml(data.email)}</a></div>
          </div>
          <hr class="divider">
          <div class="field">
            <div class="label">Telefone</div>
            <div class="value">${escapeHtml(data.phone)}</div>
          </div>
          <hr class="divider">
          <div class="field">
            <div class="label">Serviço de interesse</div>
            <div class="value">${escapeHtml(data.service)}</div>
          </div>
          <hr class="divider">
          <div class="field">
            <div class="label">Mensagem</div>
            <div class="message-box value">${escapeHtml(data.message).replace(/\n/g, '<br>')}</div>
          </div>
        </div>
        <div class="footer">
          <p>© 2025 Thais Sousa · Nail Designer — mensagem automática</p>
        </div>
      </div>
    </body>
    </html>
  `
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function sendContact(req: Request, res: Response): Promise<void> {
  const body = req.body as Partial<ContactBody>

  if (!validateBody(body)) {
    res.status(400).json({ error: 'Preencha todos os campos obrigatórios corretamente.' })
    return
  }

  try {
    const transporter = createTransporter()

    await transporter.sendMail({
      from: `"Site Thais Sousa" <${process.env.SMTP_USER}>`,
      to: `${process.env.RECIPIENT_NAME ?? 'Thais Sousa'} <${process.env.RECIPIENT_EMAIL}>`,
      replyTo: `"${body.name}" <${body.email}>`,
      subject: `[Site] Nova mensagem de ${body.name} — ${body.service}`,
      html: buildEmailHtml(body),
      text: `Nome: ${body.name}\nE-mail: ${body.email}\nTelefone: ${body.phone}\nServiço: ${body.service}\nMensagem: ${body.message}`,
    })

    res.status(200).json({ success: true, message: 'Mensagem enviada com sucesso!' })
  } catch (error) {
    console.error('[Contact Controller] Erro ao enviar e-mail:', error)
    res.status(500).json({ error: 'Erro ao enviar mensagem. Tente novamente mais tarde.' })
  }
}
