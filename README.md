# Abbas AI — Carbon Black Cyberpunk Landing Page

A premium, fully-interactive AI chatbot landing page built with **Next.js 16 + TypeScript + Tailwind CSS 4**. Features a true "Carbon Fiber + Neon" cyberpunk aesthetic with deep black backgrounds, neon cyan accents, animated glow effects, and a **real working chat** powered by GLM-5.2 (free tier) via OpenRouter.

## ✨ Features

- **Carbon Fiber + Neon cyberpunk theme** with oklch color palette
- **Animated background** — panning neon grid + mouse-reactive particle system (canvas)
- **Hero section** with animated typing tagline rotating through 5 phrases
- **8-card Features grid** with 3D mouse-tilt hover + mouse-follow glow
- **Live Chat Demo** connected to real GLM-5.2 (free) via OpenRouter (with mock fallback if no API key)
- **How It Works** timeline with alternating left/right cards
- **FAQ accordion** with 7 in-depth Q&As
- **CTA banner** with pulsing glow icon
- **Sticky responsive footer** with 4 link columns + social icons
- **Fully responsive** — mobile-first, hamburger menu on small screens

## 🚀 Quick Start (Local Development)

### 1. Install dependencies

```bash
bun install
# or: npm install / pnpm install
```

### 2. Get a free OpenRouter API key

1. Go to <https://openrouter.ai/keys>
2. Sign in with Google or GitHub
3. Click **Create Key** → copy the `sk-or-v1-...` key

> OpenRouter offers a generous free tier — `z-ai/glm-5.2:free` is completely free (no credit card required). Paid models like `z-ai/glm-4.5` or `anthropic/claude-3.5-sonnet` are available when you outgrow the free quota.

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your key:

```bash
OPENROUTER_API_KEY=sk-or-v1-your-key-here
OPENROUTER_MODEL=z-ai/glm-5.2:free
```

### 4. Run the dev server

```bash
bun run dev
```

Open <http://localhost:3000> in your browser. The chat will now use real GLM-5.2 (free).

> If you skip step 3, the chat automatically falls back to a **demo mode** with mock responses — useful for quick previews without burning API credits.

## 🌐 Deploy to Vercel (Recommended)

This project is built on Next.js 16 — Vercel is the natural deployment target.

### Step A — Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "feat: Abbas AI carbon-black landing page with GLM-5.2 chat"

# Create a new empty repo on github.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/abbas-ai.git
git branch -M main
git push -u origin main
```

### Step B — Import into Vercel

1. Go to <https://vercel.com/new>
2. Sign in with GitHub
3. Click **Import Git Repository** → select your `abbas-ai` repo
4. Vercel auto-detects Next.js — leave Framework Preset as-is
5. **Important:** scroll down to **Environment Variables** and add:

   | Name | Value | Environment |
   |------|-------|-------------|
   | `OPENROUTER_API_KEY` | `sk-or-v1-...` | Production (and Preview) |
   | `OPENROUTER_MODEL` | `z-ai/glm-5.2:free` | Production |

6. Click **Deploy** — Vercel will build and deploy in ~60 seconds
7. Your live URL will be `abbas-ai.vercel.app` (or a custom domain you configure later)

### Step C — (Optional) Add a custom domain

1. In Vercel dashboard → your project → **Settings → Domains**
2. Add your domain (e.g. `abbas-ai.com`)
3. Update your DNS provider's CNAME / A record as Vercel instructs
4. Vercel auto-provisions HTTPS

## 🔌 How the Chat Works

| File | Purpose |
|------|---------|
| `src/app/api/chat/route.ts` | Server-side Edge API route — calls OpenRouter, streams tokens back as plain text |
| `src/components/landing/live-chat-demo.tsx` | Frontend chat UI — streams response tokens, falls back to mock if API key missing |
| `.env.local` | Holds your `OPENROUTER_API_KEY` (never committed) |

The `/api/chat` route:

- Reads `messages[]` from the request body
- Prepends a system prompt that locks the model into "Abbas AI" identity
- Calls OpenRouter's `/api/v1/chat/completions` with `stream: true`
- Pipes the SSE stream back to the browser, re-emitting only the delta tokens
- Supports any OpenRouter-compatible model (GLM-5.2 free, GLM-4.5 paid, Claude, GPT-4o, Gemini, etc.) — just change `OPENROUTER_MODEL`

## 🛠 Tech Stack

- **Next.js 16** (App Router) + TypeScript 5
- **Tailwind CSS 4** with `@theme inline` variables + oklch color palette
- **shadcn/ui** (Accordion used in FAQ)
- **lucide-react** icons
- **OpenRouter** as the LLM gateway (one key → access all models)

## 📁 Project Structure

```
src/
  app/
    globals.css               # Carbon + Neon theme + custom utilities
    layout.tsx                # Abbas AI metadata, dark mode
    page.tsx                  # All sections assembled
    api/
      chat/route.ts           # Edge API route → OpenRouter streaming
  components/landing/
    animated-background.tsx   # Grid + particles canvas
    navbar.tsx
    hero.tsx                  # Typing effect
    features-grid.tsx         # 3D hover cards
    live-chat-demo.tsx        # Real GLM-5.2 chat with streaming
    how-it-works.tsx          # Timeline
    faq-section.tsx
    cta-section.tsx
    footer.tsx
    use-in-view.ts            # IntersectionObserver hook
.env.example                  # Copy to .env.local and fill in
```

## 🎨 Customization

- **Colors**: edit CSS variables in `src/app/globals.css` (the `--neon`, `--background`, etc.)
- **Brand name**: search-replace "Abbas AI" across `src/components/landing/` and `src/app/layout.tsx`
- **System prompt**: edit `SYSTEM_PROMPT` at the top of `src/app/api/chat/route.ts`
- **Default model**: change `OPENROUTER_MODEL` in `.env.local`

## 📜 License

MIT — feel free to fork, modify, and ship your own AI products on top of this.

## 💬 Support

Built with ❤️ for the AI builder community. If you ship something cool with this template, drop a star on GitHub.
