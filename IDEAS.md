# Social Dojo — Ideas & Vision

> A mobile/web app where teenagers and young adults practice social situations with AI avatars to build real-world social skills, combat loneliness, and foster genuine human connection.

---

## Mission

Combat the Gen Z loneliness epidemic by giving people a safe, judgment-free space to rehearse social interactions — so that real-life conversations feel less scary and more natural.

---

## Core Concept

Users engage in simulated social scenarios with AI avatars. Each scenario mirrors a real-life situation. After each interaction, the app provides feedback on what went well and what could improve. Skills are designed to transfer to real life.

---

## Target Audience

- **Primary:** Teenagers (13–18) and young adults (18–25)
- **Secondary:** Anyone with social anxiety or limited social experience
- Particularly useful for people who grew up heavily online and lack in-person social practice

---

## Scenario Library (Practice Situations)

### Friendship & Social
- Meeting someone new at a party or event
- Joining a group conversation that's already in progress
- Keeping a conversation going past small talk
- Reconnecting with someone you've lost touch with
- Making plans and following through socially

### Romantic & Attraction
- Approaching someone you find attractive
- Asking someone out
- Flirting without being creepy
- Handling rejection gracefully
- Going on a first date

### Empathy & Emotional Intelligence
- Comforting a friend who is stressed or upset
- Supporting someone going through a hard time
- Knowing when to give advice vs. just listen
- Reading the room and adjusting energy

### Conflict & Assertiveness
- Disagreeing with someone respectfully
- Standing up for yourself without being aggressive
- Addressing a misunderstanding with a friend
- Setting boundaries kindly but firmly

### Professional & Academic
- Introducing yourself to a professor or teacher
- Networking at an event
- Breaking the ice with a new coworker or classmate
- Asking for help without feeling embarrassed

---

## AI Avatar System

- Avatars have distinct **personalities** (introverted, bubbly, reserved, anxious, confident, etc.)
- Avatars have **moods** that shift based on how the user engages
- Different avatars unlock at higher levels
- Avatars give **natural reactions** — they can seem distracted, warm up slowly, or respond enthusiastically depending on user input
- **MVP:** Text-based interaction only (no voice). Voice input/output is a v2 feature.
- **Avatar style:** Clearly animated character (not photorealistic) to avoid uncanny valley. Multiple animation states: idle, talking, listening, thinking.
- **Animation method (MVP):** State-driven SVG/CSS — a self-contained character animated entirely in code (blink, idle bob, "talking" mouth, and mood expressions). No external assets to source or license, tiny payload, and fully themeable via CSS variables. The avatar reacts to a `mood` field (`happy` / `neutral` / `thinking` / `surprised`) returned by the LLM on each turn.
  - **Why SVG for the MVP:** ships immediately with zero asset hunting and wires directly to the existing JSON response. Tradeoff accepted: less visual polish than illustrated motion.
  - **Upgrade path (post-validation):** the rest of the app only depends on the avatar's `mood`/`speaking` props, so the `Avatar` component can be swapped without touching chat or coach logic. If more warmth is needed → **Lottie** (designer-made `.json`, richer motion). If avatar personalities become a core selling point → **Rive** (interactive state-machine character, most expressive).
- Avatar is the same entity as the coach — dual persona in one character

---

## Gamification System

### Experience Points (XP)
- Earned per scenario completed
- Bonus XP for: completing without hints, trying harder difficulty, getting high feedback scores
- Streak bonuses for daily practice

### Levels & Ranks
- Start as a "Wallflower" → progress through ranks like "Small Talker," "Social Spark," "Connector," "Charisma Master," etc.
- Each level unlocks new scenarios, avatars, or customization options

### Unlocks
- New scenario types (romantic scenarios unlock at higher levels to keep it age-appropriate)
- New avatar personalities and appearances
- New environments/settings for practice (café, party, school hallway, etc.)
- Profile badges and titles

### Challenges & Quests
- Daily challenge: "Start a conversation with someone who seems shy"
- Weekly quest: "Complete 3 empathy scenarios"
- Milestone quests: "Survive an awkward silence without panicking"

### Streaks & Social Proof
- Daily practice streaks
- Leaderboards (opt-in) within friend groups
- Sharable "Social Report Cards" showing growth over time

---

## Feedback & Learning System

After each scenario:
- **Score breakdown:** Tone, engagement, empathy, assertiveness, etc.
- **Highlight moments:** What you said that landed well
- **Coaching tips:** Specific suggestions for improvement
- **Replayability:** Option to redo the scenario with new choices
- AI coach persona (optional mentor character) that gives warm, encouraging feedback

### MVP Feedback Design — Real-Time Side Panel

Feedback is delivered **after every single exchange**, not just at the end of a scenario. The avatar plays two roles simultaneously:

1. **In character** — responds as the person in the scenario
2. **As coach** — gives brief, constructive feedback on the user's last message

The UI is a **two-column layout**:
- **Left:** The conversation (avatar + chat log + input bar)
- **Right:** Coach panel — shows the latest piece of feedback, updating live with each exchange

Each LLM call returns structured JSON:
```json
{
  "avatar": "Oh my god, yes! I love this playlist too — do you know the host?",
  "coach": "Good opener — you matched their energy. Next time try adding a question to keep it going, which you actually did here. Nice."
}
```

Single API call per user message using GPT-4o-mini (~$0.001/exchange).

---

## Onboarding

- Short quiz to assess current social comfort level
- User picks areas they want to improve (making friends, dating, confidence, etc.)
- Custom learning path generated based on goals
- First scenario is always low-stakes and confidence-building

---

## Safety & Age-Appropriateness

- Romantic scenarios gated behind age verification or level progression
- All content reviewed for appropriateness for teens
- No real user-to-user interaction (purely AI) to prevent harassment
- Mental health resources surfaced if distress signals are detected in input

---

## Monetization (Future)

- Free tier: limited scenarios per day
- Premium: unlimited practice, advanced feedback, exclusive avatars
- School/institution licenses for social-emotional learning (SEL) programs
- Pro-bono / grant-funded access for underserved youth programs

---

## Platform

- Mobile-first (iOS + Android) with web companion
- Offline mode for core scenarios
- Accessibility: screen reader support, adjustable text size, colorblind-friendly palette

### MVP Platform — Web App

- **Stack:** Next.js (React + built-in API routes). The API route keeps the LLM key server-side so it never reaches the browser; this is also the cleanest path to adding Supabase + deploying on Vercel later.
- **LLM:** Claude (Anthropic API), defaulting to `claude-sonnet-4-5`. A single model call per turn plays **both** roles — the in-character "Alex" reply and the coach feedback — and returns strict JSON (`reply`, `mood`, `coach`).
- **Avatar:** State-driven SVG/CSS (see AI Avatar System above).
- **Hosting:** TBD (Vercel recommended).
- **Database:** TBD (Supabase recommended for user progress/XP). Not needed for the MVP.

**File structure (current):**
```
party-practice/
├── app/
│   ├── api/chat/route.js     ← server route → Anthropic (key stays server-side)
│   ├── layout.jsx
│   ├── page.jsx              ← main screen: avatar + chat + coach panel
│   └── globals.css           ← all styling + avatar animations
├── components/
│   ├── Avatar.jsx            ← state-driven animated SVG character
│   ├── ChatPanel.jsx         ← message log + input box
│   └── CoachPanel.jsx        ← side-panel feedback cards
├── lib/
│   └── prompts.js            ← character + coach system prompt, opening line
├── .env.local                ← ANTHROPIC_API_KEY (+ optional ANTHROPIC_MODEL)
├── package.json
├── next.config.mjs
└── jsconfig.json             ← enables the "@/..." import alias
```

**External dependencies (all free):**
- Anthropic JS SDK (`@anthropic-ai/sdk`)
- Next.js + React (build + UI; SVG avatar needs no animation library)
- Node.js 18+ (local dev)

---

## Potential Names

- **Social Dojo** — practice makes you better, like martial arts for social life
- Spark
- The Lounge
- Connect
- Outgoing
- HeyThere

---

## MVP Scenario — House Party (v1)

The first and only scenario for the MVP. Sets the tone for the whole product.

- **Setting:** A house party
- **Avatar personality:** Friendly, warm, slightly curious, easy to talk to
- **User's role:** They just met this person and are starting a conversation
- **Goal:** Practice initiating, sustaining small talk, and showing genuine interest
- **Coach focus:** Engagement, follow-up questions, matching energy, avoiding dead ends

---

## Open Questions & Ideas to Explore

- [ ] Should there be a real human coaching option (human + AI hybrid)?
- [ ] Can AI analyze voice tone/pacing and give feedback on delivery, not just content? (v2 with voice)
- [ ] Partner with schools or therapists for credibility and distribution?
- [ ] Real-world missions: "Go say hi to one stranger today" — self-reported with reflection prompt
- [ ] Community aspect: anonymous shared wins ("I asked someone out today!") for social proof and encouragement?
- [ ] AR mode: practice overlaid on real-world camera view?
- [ ] Multiplayer mode: practice with a friend who plays the avatar role?
- [ ] Integration with mental health apps or therapist referrals?
- [ ] COPPA compliance strategy for under-13 users (if scope expands)
