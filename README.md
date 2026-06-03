# Party Practice 🎉

A tiny social-skills simulator. You walk up to **Alex**, a friendly stranger at a
house party, and practice making conversation. Every message you send gets:

- an **in-character reply** from Alex, and
- **live coaching** in the side panel (what worked + one thing to try next).

The avatar is a state-driven SVG that blinks, bobs, "talks," and changes mood
(happy / neutral / thinking / surprised) based on the conversation. No voice, no
external animation assets.

## What's in here

```
party-practice/
├─ app/
│  ├─ api/chat/route.js     # server route -> Anthropic (your key stays server-side)
│  ├─ layout.jsx
│  ├─ page.jsx              # main screen: avatar + chat + coach panel
│  └─ globals.css           # all styling + avatar animations
├─ components/
│  ├─ Avatar.jsx            # the animated SVG character
│  ├─ ChatPanel.jsx         # message log + input box
│  └─ CoachPanel.jsx        # side-panel feedback cards
├─ lib/
│  └─ prompts.js            # character + coach system prompt, opening line
├─ .env.local.example       # copy to .env.local and add your key
├─ package.json
├─ next.config.mjs
└─ jsconfig.json            # enables the "@/..." import alias
```

## Run it

You need **Node.js 18+** and an **Anthropic API key**. That's it for the MVP —
no database or hosting required yet.

```bash
cd party-practice
npm install
cp .env.local.example .env.local   # then paste your key into .env.local
npm run dev
```

Open http://localhost:3000.

## Configuration

`.env.local`:

- `ANTHROPIC_API_KEY` — required. Get one at https://console.anthropic.com/
- `ANTHROPIC_MODEL` — optional, defaults to `claude-sonnet-4-5`.

## How it works

A single model call per turn plays **both** roles — Alex and the coach — and
returns strict JSON (`reply`, `mood`, `coach`). `app/page.jsx` splits that into
the chat bubble, the avatar's mood/animation, and the coach cards. Keeping the
key in the server route (`app/api/chat/route.js`) means it never reaches the
browser.

## Later (not needed for the MVP)

- **Supabase**: persist conversations / save coaching history. Add the client in
  a `lib/supabase.js` and call it from the API route.
- **Hosting**: deploy to Vercel; set `ANTHROPIC_API_KEY` in project env vars.
- **Voice**: add TTS for Alex and speech-to-text for the user.
- **More scenarios**: parameterize the system prompt (job interview, first date,
  networking) and let the user pick.
