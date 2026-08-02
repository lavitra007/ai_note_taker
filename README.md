# Memoir — Local Groq AI Note Taker

Memoir turns MP3, WAV, M4A recordings—or pasted class notes, articles, and documentation—into structured insights. It uses Groq for both transcription and note analysis. No database, Supabase project, Gemini key, or other cloud service is required.

## What it does

- Groq Whisper Large V3 Turbo transcribes recordings.
- Groq Llama 3.3 70B generates structured JSON with bullet summaries, keywords, simplified explanations, action items, decisions, questions, and flashcards.
- Notes, transcripts, and AI output are stored locally in `data/notes.json`.
- Uploaded audio is stored locally in `data/audio/` and removed when its note is deleted.

## Set up

1. Get a Groq API key from the [Groq Console](https://console.groq.com/keys).
2. Copy `.env.example` to `.env.local` and add your key:

   ```bash
   GROQ_API_KEY=gsk_your_groq_key
   ```

3. Install and run the app:

   ```bash
   npm install
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Local-data notes

- Keep the app on a local machine. JSON-file storage is intended for one local user, not multi-user or serverless deployment.
- Back up `data/notes.json` and `data/audio/` if you want to retain your notes.
- Keep `.env.local` private. It is ignored by Git and the Groq key is only used by server routes.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```
