<div align="center">
<img src="public/logo.svg" alt="Meetzo logo" width="64" />

# Meetzo

**Meetings that remember everything, so you don't have to.**

Video calls with custom AI agents that transcribe every word, then turn
the call into a summary, action items and answers you can search later.

[Live app](https://meetzo.vercel.app) ·
[How to use](https://meetzo.vercel.app/how-to-use) ·
Demo: `demo@meetai.app` / `Demo@12345` (shared — use your own account for private meetings)

![Meetzo landing page](docs/screenshots/landing.jpg)
</div>

## The flow

```text
Create agent → start call → live captions + recording
             → transcript → Gemini summary · action items · decisions
             → Ask AI chat · talk-time analytics · Markdown report
```

- **Custom AI agents** — your instructions per meeting, plus templates:
  Interviewer, Sales Coach, Standup Host, Tutor, Brainstorm Partner.
- **Video meetings** — Stream Video with lobby, recording, live captions
  and automatic transcription; invite by link or calendar `.ics`.
- **After the call** — summary, owners + due dates, follow-up email draft,
  transcript search, recording playback and post-meeting Q&A.
- **Honest AI tiers** — a free Gemini key powers summaries/Q&A (OpenAI is
  an optional fallback; the live voice agent needs paid OpenAI Realtime).
  With no AI key, calls, recordings and transcripts still work and the AI
  panels say so instead of crashing. See [docs/GEMINI_INTEGRATION.md](./docs/GEMINI_INTEGRATION.md).

## Stack

| Layer | Choice |
|---|---|
| App | Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui |
| API | tRPC 11 + TanStack Query |
| Auth | Better Auth — email/password, optional GitHub/Google OAuth |
| Data | Neon Postgres + Drizzle ORM |
| Calls | Stream Video + Stream Chat |
| Jobs | Inngest (transcript → summary pipeline) |
| Optional | Polar billing · OpenAI Realtime voice agent |

## Run it locally

Needs Node.js 20+, a free [Neon](https://console.neon.tech) database and a
free [Stream](https://dashboard.getstream.io) app; a free
[Gemini key](https://aistudio.google.com/apikey) enables summaries/Q&A.

```bash
git clone https://github.com/Arifcodes11/meetzo.git
cd meetzo
npm install
cp .env.example .env.local   # fill it in — every variable is documented there
npm run db:push              # create tables with Drizzle
npm run dev                  # http://localhost:3000
```

For webhooks/jobs locally: `npx inngest-cli@latest dev` and
`npm run dev:webhook` (ngrok), then point both Stream apps at
`https://<your-tunnel>/api/webhook` with events `call.session_started`,
`call.session_participant_left`, `call.session_ended`,
`call.transcription_ready`, `call.recording_ready`, `message.new`.

## Environment

All names live in [`.env.example`](./.env.example): `DATABASE_URL`,
`BETTER_AUTH_SECRET`, `NEXT_PUBLIC_APP_URL` (minimum), Stream keys
(`NEXT_PUBLIC_STREAM_VIDEO_API_KEY`, `STREAM_VIDEO_SECRET_KEY`,
`NEXT_PUBLIC_STREAM_CHAT_API_KEY`, `STREAM_CHAT_SECRET_KEY`), Inngest
(`INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY`), and optional `GEMINI_API_KEY`,
`OPENAI_API_KEY`, GitHub/Google OAuth and Polar variables. Never commit a
filled-in `.env` file.

## Status & docs

Live on Vercel + Neon free tiers. Scripts: `dev`, `build`, `start`, `lint`,
`typecheck`, `db:push`, `db:studio`. Deeper reading:
[Architecture](docs/ARCHITECTURE.md) · [Development](docs/DEVELOPMENT.md) ·
[Deployment](docs/DEPLOYMENT.md) · [Principles](docs/PRINCIPLES.md) ·
[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

Built by [Mohd Arif](https://github.com/Arifcodes11), Software Engineer.
MIT licensed — see [LICENSE](./LICENSE).
