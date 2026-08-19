# Abbas AI — Carbon Black Cyberpunk AI Chatbot Platform

A full-stack, production-ready AI chatbot SaaS built by **Abbas Hussain**. Features a "Carbon Fiber + Neon" cyberpunk aesthetic, real-time streaming chat powered by **GLM-5.2 (free)** via OpenRouter, user authentication, multi-conversation history, and a trained AI that knows its creator.

## ✨ Features

### Landing Page (public)
- Carbon Fiber + Neon cyberpunk theme with animated particle background
- Hero section with typing effect
- 8-card features grid with 3D mouse-tilt hover
- **Live chat demo** — works for everyone (saves history if logged in)
- How It Works timeline, FAQ accordion, CTA banner, sticky footer

### Chat App (`/chat`, login required)
- Multi-conversation sidebar (ChatGPT-style)
- Create / rename / delete conversations
- Real-time streaming responses from GLM-5.2
- Markdown rendering with **syntax-highlighted code blocks**
- Copy button on every AI response
- **Regenerate** button on last AI response
- Auto-generated conversation titles (from first message)
- Stop button to abort streaming mid-response
- Mobile-responsive sidebar with hamburger toggle

### Auth System
- Email + Password authentication (NextAuth.js v4)
- bcrypt password hashing (12 rounds)
- JWT session strategy (serverless-friendly)
- Signup → auto-login → redirect to `/chat`
- Sign out from sidebar or navbar

### Trained AI Identity
The AI is trained to know its creator. Ask **"Who created you?"** and it will respond:
> "I was created by **Abbas Hussain**, a full-stack developer who designed and built me as the Abbas AI platform."

The AI never claims to be ChatGPT, Claude, Gemini, or any other AI — it's exclusively Abbas AI built by Abbas Hussain.

## 🏗 Architecture

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) + TypeScript 5 |
| Styling | Tailwind CSS 4 + custom oklch neon palette |
| Auth | NextAuth.js v4 (Credentials provider, JWT sessions) |
| Database | Postgres via **Vercel Postgres** (+ Prisma ORM with driver adapters) |
| Password Hashing | bcryptjs (12 rounds) |
| LLM | GLM-5.2 (free tier) via **OpenRouter** streaming API |
| Markdown | react-markdown + react-syntax-highlighter (Prism) |
| Icons | lucide-react |

## 🚀 Local Development Setup

### 1. Install dependencies

```bash
bun install
# or: npm install / pnpm install
```

### 2. Create a Vercel Postgres database (free)

1. Go to https://vercel.com/dashboard → **Storage** → **Create Database** → **Postgres**
2. Name it `abbas-ai-db` (or anything)
3. After creation, click **`.env.local`** tab → copy the `DATABASE_URL` value (starts with `postgres://`)

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in:

```bash
# Postgres connection string (from Vercel Storage step above)
DATABASE_URL=postgres://...your-vercel-postgres-url

# NextAuth secret — generate with: openssl rand -base64 32
NEXTAUTH_SECRET=your-random-secret

# NextAuth URL
NEXTAUTH_URL=http://localhost:3000

# OpenRouter API key — get free at https://openrouter.ai/keys
OPENROUTER_API_KEY=sk-or-v1-...

# Model (free GLM-5.2)
OPENROUTER_MODEL=z-ai/glm-5.2:free
```

### 4. Push the schema to your Postgres database

```bash
bun run db:push
```

This creates all tables (User, Account, Session, Conversation, Message, etc.)

### 5. Run the dev server

```bash
bun run dev
```

Open http://localhost:3000 — your chat is now fully functional with auth + history.

## 🌐 Deploy to Vercel

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "feat: Abbas AI SaaS — auth, chat history, trained GLM-5.2"
git remote add origin https://github.com/YOUR_USERNAME/abbas-ai.git
git push -u origin main
```

### Step 2 — Create Vercel Postgres database

1. https://vercel.com/dashboard → **Storage** → **Create Database** → **Postgres**
2. Once created, click **Connect to Project** and select your `abbas-ai` project (import first if needed)

### Step 3 — Import repo on Vercel

1. https://vercel.com/new → import your `abbas-ai` repo
2. Framework preset auto-detects as Next.js — leave defaults
3. **Environment Variables** — add all 5:

| Name | Value |
|------|-------|
| `DATABASE_URL` | (auto-populated if you connected Postgres in Step 2; otherwise paste from Storage) |
| `NEXTAUTH_SECRET` | generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` (use your final Vercel URL) |
| `OPENROUTER_API_KEY` | `sk-or-v1-...` |
| `OPENROUTER_MODEL` | `z-ai/glm-5.2:free` |

4. Click **Deploy** — Vercel builds in ~90 seconds
5. After deploy, run the database migration:

```bash
# Run this once after first deploy to create tables
vercel env pull .env.production.local
bun run db:push
```

Or use Prisma's `db push` via Vercel CLI / terminal:

```bash
DATABASE_URL="your-production-postgres-url" bun run db:push
```

### Step 4 — Verify

- Visit `https://your-app.vercel.app`
- Sign up for an account
- Start a chat, ask "Who created you?" — Abbas AI should reply "I was created by Abbas Hussain"
- Refresh the page — your conversation history should still be there

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts   # NextAuth handler
│   │   │   └── signup/route.ts          # Signup with bcrypt
│   │   ├── chat/route.ts                # Streaming chat (OpenRouter → GLM-5.2)
│   │   └── conversations/
│   │       ├── route.ts                 # GET list / POST create
│   │       └── [id]/route.ts            # GET / PATCH / DELETE one
│   ├── chat/page.tsx                    # Main chat workspace (auth-protected)
│   ├── login/page.tsx                   # Login form
│   ├── signup/page.tsx                  # Signup form
│   ├── globals.css                      # Carbon + Neon theme
│   ├── layout.tsx                       # Root layout (NextAuth Provider)
│   └── page.tsx                         # Landing page
├── components/
│   ├── chat/
│   │   ├── chat-area.tsx                # Main chat UI (streaming, regenerate)
│   │   ├── conversation-sidebar.tsx     # Conversation list (rename/delete/new)
│   │   ├── markdown-renderer.tsx        # Markdown + code highlighting
│   │   └── message-item.tsx             # Single message (copy, regenerate)
│   ├── landing/                         # Landing page components
│   ├── providers.tsx                    # NextAuth SessionProvider
│   └── ui/                              # shadcn/ui components
├── lib/
│   ├── ai-prompt.ts                     # TRAINED Abbas AI system prompt
│   ├── auth.ts                          # NextAuth config (Credentials)
│   ├── chat-client.ts                   # Frontend streaming client
│   ├── db.ts                            # Prisma client (Postgres adapter)
│   └── utils.ts                         # shadcn helpers
├── middleware.ts                        # Protects /chat route
prisma/
└── schema.prisma                        # User, Conversation, Message models
```

## 🎨 Customization

- **AI identity / training**: edit `src/lib/ai-prompt.ts` — change creator name, personality, rules
- **Brand name**: search-replace "Abbas AI" across `src/components/landing/` and `src/lib/ai-prompt.ts`
- **Colors**: edit CSS variables in `src/app/globals.css` (the `--neon`, `--background`, etc.)
- **Default LLM model**: change `OPENROUTER_MODEL` env var (e.g., `z-ai/glm-4.5` for paid)

## 🔒 Security Notes

- Passwords hashed with bcrypt (12 rounds) — never stored plaintext
- All conversation routes verify ownership (no IDOR vulnerabilities)
- `/chat` route protected by middleware — anonymous users redirected to `/login`
- `.env.local` is gitignored — keys never committed
- Use short-lived PATs when pushing from machines you don't control

## 📜 License

MIT — built with ❤️ by **Abbas Hussain**.
