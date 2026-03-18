# Contributing to AI Arena

Thank you for your interest in contributing! Here's how to get started.

## Development Setup

1. Fork and clone the repo
2. Run `npm install`
3. Copy `.dev.vars.example` to `.dev.vars` and add your keys
4. Run `npm run dev` to start the local dev server

## Adding a New AI Provider

Each provider needs these fields in `src/index.js`:

```js
{
  id: "unique-id",           // kebab-case unique identifier
  name: "Display Name",      // shown in the UI
  company: "Company Name",   // shown below the model name
  color: "#HEX",             // card accent color
  model: "model-id",         // exact model string for the API
  tier: "user",              // "builtin" (server key) or "user" (browser key)
  envKey: "API_KEY_NAME",    // environment variable name

  req(prompt, key) {
    return {
      url: "https://api.example.com/v1/chat",
      headers: { Authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ model: this.model, messages: [{ role: "user", content: prompt }] })
    };
  },

  parse: d => d?.choices?.[0]?.message?.content ?? null,
}
```

Also add to the frontend `PS` array (search for `const PS=[` in `src/index.js`).

## Pull Request Guidelines

- One feature/fix per PR
- Test locally before submitting
- Update README if adding new providers
- Never commit API keys or `.dev.vars`
