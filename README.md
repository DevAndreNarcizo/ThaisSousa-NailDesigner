# Thais Sousa | Nail Designer — Site Profissional

Site profissional e elegante para Thais Sousa, Nail Designer. Desenvolvido com React + TypeScript (frontend) e Node.js + Express (backend).

---

## Stack

| Camada | Tecnologias |
|--------|------------|
| Frontend | React 18, TypeScript, Vite, TailwindCSS, Framer Motion, React Router |
| Backend | Node.js, Express, TypeScript, Nodemailer, express-rate-limit |
| Deploy | Frontend → Vercel/Netlify · Backend → Railway/Render |

---

## Instalação local

### Pré-requisitos
- Node.js 18+
- npm ou pnpm

### 1. Clone e entre no projeto

```bash
git clone <repo-url>
cd Site-Profissional-NailDesigner
```

### 2. Frontend (client)

```bash
cd client
npm install
npm run dev
# http://localhost:5173
```

### 3. Backend (server)

```bash
cd server
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais SMTP

npm run dev
# http://localhost:3001
```

---

## Configuração do .env (server)

```env
PORT=3001
NODE_ENV=development

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_app_password   # Google App Password
RECIPIENT_EMAIL=thais@email.com.br
RECIPIENT_NAME=Thais Sousa

CLIENT_URL=http://localhost:5173
```

> **Como gerar o App Password do Gmail:**
> 1. Acesse [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
> 2. Selecione "Outro" → nomeie como "Site Thais"
> 3. Copie a senha gerada para `SMTP_PASS`

---

## Deploy

### Frontend → Vercel

```bash
# Instale a CLI da Vercel
npm i -g vercel

cd client
vercel --prod
```

Adicione a variável de ambiente no painel da Vercel:
```
VITE_API_URL=https://seu-backend.railway.app
```

No `vite.config.ts`, o proxy já aponta para `/api`. Em produção, configure o `VITE_API_URL` e atualize as chamadas do Axios se necessário.

### Backend → Railway

1. Crie conta em [railway.app](https://railway.app)
2. Crie um novo projeto → "Deploy from GitHub"
3. Adicione as variáveis de ambiente (`.env` values)
4. Railway detecta automaticamente Node.js e usa `npm start`

---

## Estrutura do projeto

```
├── client/              # React App (Vite)
│   ├── public/
│   │   └── assets/      # Favicon, imagens estáticas
│   └── src/
│       ├── components/  # Navbar, Footer, Hero, ServiceCard, etc.
│       ├── pages/       # Home, Services, Gallery, Contact
│       ├── hooks/       # useScrolled, useInView, usePhoneMask
│       ├── styles/      # globals.css (Tailwind)
│       └── types/       # TypeScript interfaces
│
└── server/              # Node.js API
    └── src/
        ├── controllers/ # contactController.ts
        ├── middleware/  # rateLimiter.ts
        ├── routes/      # contact.ts
        └── server.ts
```

---

## Personalização

| O que mudar | Onde |
|-------------|------|
| Número WhatsApp | `client/src/components/WhatsAppButton/WhatsAppButton.tsx` |
| Fotos da galeria | `client/src/components/GalleryGrid/GalleryGrid.tsx` |
| Preços dos serviços | `client/src/pages/Home/ServicesPreview.tsx` |
| Localização/horário | `client/src/pages/Contact/Contact.tsx` |
| Cores | `client/tailwind.config.js` |

---

© 2025 Thais Sousa · Todos os direitos reservados
