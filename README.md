# ⚔️ AI Arena — Battle of Intelligence

> Compare every major AI model side-by-side in real-time. Ask one question, get answers from 12+ models simultaneously, and see which AI performs best — scored automatically.

![AI Arena Screenshot](https://img.shields.io/badge/Status-Live-brightgreen) ![Cloudflare Workers](https://img.shields.io/badge/Deployed%20on-Cloudflare%20Workers-F38020?logo=cloudflare) ![License](https://img.shields.io/badge/License-MIT-blue) ![Models](https://img.shields.io/badge/Models-12%2B-purple)

---

## ✨ Features

- **12+ AI Models** — LLaMA, Mistral, GPT-4o, Gemini, Claude, Grok, DeepSeek, Qwen, Perplexity, Cohere, and more
- **Real-time Parallel Queries** — all models respond simultaneously using `Promise.all`
- **Smart Scoring** — automatic accuracy, clarity and helpfulness scoring (1–10) powered by LLaMA
- **Best Answer Detection** — clearly highlights the top-performing response
- **Futuristic UI** — dark sci-fi design with neon effects, animated grid, and glowing cards
- **Two-tier Model Access**:
  - 🟢 **Free built-in models** (LLaMA 3.3 70B + Mistral Large) — always available, no user action needed
  - 🔑 **User-unlockable models** — users paste their own API keys in the browser UI
- **Edge Deployed** — runs on Cloudflare's global network for ultra-low latency
- **Zero Database** — fully stateless, no backend infrastructure needed
- **API keys never stored** on the server — user keys stay in the browser only

---

## 🤖 Supported Models

| Model | Provider | Type | Get Key |
|---|---|---|---|
| LLaMA 3.3 70B | Groq | ✅ Built-in (Free) | [console.groq.com](https://console.groq.com/keys) |
| Mistral Large | Mistral AI | ✅ Built-in (Free) | [console.mistral.ai](https://console.mistral.ai/api-keys) |
| GPT-4o | OpenAI | 🔑 User Key | [platform.openai.com](https://platform.openai.com/api-keys) |
| Gemini 2.0 Flash | Google | 🔑 User Key | [aistudio.google.com](https://aistudio.google.com/app/apikey) |
| Claude 3.5 Sonnet | Anthropic | 🔑 User Key | [console.anthropic.com](https://console.anthropic.com/settings/keys) |
| Grok-2 | xAI | 🔑 User Key | [console.x.ai](https://console.x.ai) |
| DeepSeek V3 | DeepSeek | 🔑 User Key | [platform.deepseek.com](https://platform.deepseek.com/api_keys) |
| Qwen 2.5 72B | Together AI | 🔑 User Key | [api.together.xyz](https://api.together.xyz/settings/api-keys) |
| LLaMA 3.1 405B | Meta (Together) | 🔑 User Key | [api.together.xyz](https://api.together.xyz/settings/api-keys) |
| Sonar Pro | Perplexity | 🔑 User Key | [perplexity.ai](https://www.perplexity.ai/settings/api) |
| Command R+ | Cohere | 🔑 User Key | [dashboard.cohere.com](https://dashboard.cohere.com/api-keys) |
| Gemma 3 27B | Google (OpenRouter) | 🔑 User Key | [openrouter.ai](https://openrouter.ai/keys) |

---

## 🏗️ Architecture

```
User Prompt
     │
     ▼
Cloudflare Worker (Edge)
     │
     ├── Fan-out (Promise.all) ─────────────────────────────┐
     │   ├── Groq API (LLaMA 3.3 70B)    [built-in key]    │
     │   ├── Mistral API                  [built-in key]    │
     │   ├── OpenAI API (GPT-4o)          [user key]        │
     │   ├── Google API (Gemini)          [user key]        │
     │   └── ... 8 more providers         [user keys]       │
     │                                                       │
     ◄──────────────── Collect all responses ───────────────┘
     │
     ├── Auto-scoring via LLaMA (accuracy + clarity + helpfulness)
     │
     └── Return results + scores + best pick → Frontend
```

---

## 🚀 Quick Start

### Prerequisites
- [Node.js 18+](https://nodejs.org)
- [Cloudflare account](https://cloudflare.com) (free)
- [Groq API key](https://console.groq.com/keys) (free)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-arena.git
cd ai-arena
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up local secrets

```bash
cp .dev.vars.example .dev.vars
# Edit .dev.vars and add your API keys
```

### 4. Run locally

```bash
npm run dev
# Open http://localhost:8787
```

---

## ☁️ Deploy to Cloudflare Workers

### Step 1 — Login to Cloudflare

```bash
npx wrangler login
```

### Step 2 — Set your server-side secrets

These are the built-in models that work for all users automatically:

```bash
# Required — free to get
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put MISTRAL_API_KEY
```

> ⚠️ Never put API keys directly in code or commit them to GitHub. Always use `wrangler secret put`.

### Step 3 — Deploy

```bash
npm run deploy
```

Your app will be live at:
```
https://ai-arena.<your-subdomain>.workers.dev
```

---

## 🔁 Auto-Deploy with GitHub Actions

This repo includes a GitHub Actions workflow for automatic deployment on every push to `main`.

### Setup

1. Get your Cloudflare API token:
   - Go to [Cloudflare Dashboard → My Profile → API Tokens](https://dash.cloudflare.com/profile/api-tokens)
   - Create token with **Edit Cloudflare Workers** permission

2. Get your Account ID:
   - Go to [Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com)
   - Your Account ID is in the right sidebar

3. Add secrets to GitHub:
   - Go to your GitHub repo → **Settings → Secrets and variables → Actions**
   - Add `CLOUDFLARE_API_TOKEN`
   - Add `CLOUDFLARE_ACCOUNT_ID`

Now every `git push` to `main` auto-deploys! ✅

---

## 📁 Project Structure

```
ai-arena/
├── src/
│   └── index.js              # Main Cloudflare Worker (backend + frontend)
├── .github/
│   └── workflows/
│       └── deploy.yml        # Auto-deploy GitHub Action
├── .dev.vars.example         # Template for local secrets
├── .gitignore                # Excludes secrets & node_modules
├── wrangler.toml             # Cloudflare Workers config
├── package.json              # npm scripts & dependencies
├── LICENSE                   # MIT License
└── README.md                 # This file
```

---

## 🔌 API Reference

### `POST /query`

Fan out a prompt to all selected models and return results with scoring.

**Request:**
```json
{
  "prompt": "Explain quantum entanglement simply",
  "providers": ["groq-llama", "mistral", "gpt4o"],
  "userKeys": {
    "OPENAI_API_KEY": "sk-..."
  }
}
```

**Response:**
```json
{
  "results": [
    {
      "id": "groq-llama",
      "name": "LLaMA 3.3 70B",
      "company": "Groq",
      "response": "...",
      "latency": 312
    }
  ],
  "scoring": {
    "best_id": "groq-llama",
    "best_reason": "Most concise and accurate explanation",
    "scores": {
      "groq-llama": { "accuracy": 9, "clarity": 9, "helpfulness": 8 }
    },
    "totals": { "groq-llama": 8.7 }
  },
  "timestamp": "2026-03-19T00:00:00.000Z"
}
```

### `GET /providers`
Returns list of all available providers and their configuration.

### `GET /health`
Health check endpoint.

---

## 🛠️ Configuration

### Adding More Built-in Models

To make additional models available to all users (you pay the API cost), add them to `PROVIDERS` in `src/index.js` with `tier: "builtin"`, then set the secret:

```bash
wrangler secret put OPENAI_API_KEY
```

And update the provider in code:
```js
{ id: "gpt4o", tier: "builtin", envKey: "OPENAI_API_KEY", ... }
```

### Customizing the UI

The entire frontend is inlined in `src/index.js` inside the `HTML` template literal at the bottom of the file. Edit the HTML/CSS/JS there directly.

---

## 💰 Monetization Ideas

- **Freemium** — limit free users to N queries/day using Cloudflare D1
- **Subscriptions** — integrate Stripe for $5–15/month unlimited access
- **API Credits** — sell usage credits with a margin over provider costs
- **White Label** — license to businesses for a monthly fee

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/add-new-model`)
3. Commit your changes (`git commit -m 'Add Llama 3.2 support'`)
4. Push to the branch (`git push origin feature/add-new-model`)
5. Open a Pull Request

### Adding a New AI Provider

1. Add a new entry to the `PROVIDERS` array in `src/index.js`
2. Follow the existing pattern with `id`, `name`, `company`, `color`, `model`, `tier`, `envKey`, `req()`, and `parse()`
3. Add the corresponding entry to the frontend `PS` array
4. Update this README with the new provider

---

## 📄 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

Built with:
- [Cloudflare Workers](https://workers.cloudflare.com/) — serverless edge runtime
- [Groq](https://groq.com/) — ultra-fast LLM inference
- [Orbitron](https://fonts.google.com/specimen/Orbitron) & [Exo 2](https://fonts.google.com/specimen/Exo+2) — fonts

---

<p align="center">
  <strong>AI Arena</strong> · Powered by Cloudflare Workers · Intelligence at the Edge
</p>
