# Memoir - Local Groq AI Note Taker

Memoir is a local AI note-taking web application built with Next.js and the Groq SDK. It converts audio recordings (MP3, WAV, M4A) and pasted text notes into structured insights using Groq Whisper Large V3 Turbo for transcription and Groq Llama 3.3 70B for content analysis.

All application state and uploaded audio files are stored locally on disk (`data/notes.json` and `data/audio/`), eliminating the need for a database or cloud storage provider.

## Tech Stack

* **Framework**: Next.js 15 (App Router) with React 19 and TypeScript
* **Styling**: Tailwind CSS with `clsx` and `tailwind-merge`
* **AI Provider**: Groq API
  * Transcription: `whisper-large-v3-turbo`
  * Analysis: `llama-3.3-70b-versatile`
* **Validation**: Zod schema validation (`zod`)
* **Storage**: Local JSON and file-system storage (`node:fs/promises`)

## Key Features

* **Audio Transcription**: Upload audio files (MP3, WAV, M4A) for speech-to-text transcription.
* **Text Note Processing**: Paste raw meeting notes, lecture notes, or articles for analysis.
* **Structured Insights**: Generates structured JSON outputs validated via Zod schemas, including:
  * Concise title and bullet-point summary
  * Simplified explanation for beginners
  * Key points and key questions
  * Action items and decisions
  * Relevant keywords
  * Flashcards with question and answer pairs
* **Local Persistence**: Saves note data in `data/notes.json` and uploaded audio files in `data/audio/`. Deleting a note automatically removes the associated audio file from disk.

## Project Structure

```
ai_notetaker/
├── data/                       # Local file storage (audio files and JSON database)
│   └── audio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── notes/          # API route handlers for audio notes, text notes, and deletion
│   │   ├── notes/              # Note list, creation forms, and detail view pages
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx            # Application home page
│   ├── components/             # Reusable UI components and forms
│   │   ├── ui/                 # Base UI primitives (button, card)
│   │   ├── delete-note-button.tsx
│   │   ├── note-card.tsx
│   │   ├── status-badge.tsx
│   │   ├── text-insight-form.tsx
│   │   └── upload-note-form.tsx
│   └── lib/
│       ├── ai/                 # Groq SDK clients for transcription and analysis
│       ├── notes/              # Repository layer, Zod schemas, and TypeScript types
│       ├── storage/            # Local disk audio file handler
│       ├── env.ts              # Server environment variable parser
│       └── utils.ts            # Helper utilities
├── .env.example                # Environment variable template
└── README.md
```

## Getting Started

### Prerequisites

* Node.js 18+ and npm installed.
* A Groq API key from the [Groq Console](https://console.groq.com/keys).

### Installation

1. Clone the repository and navigate into the project directory:

```bash
git clone <repository-url>
cd ai_notetaker
```

2. Install project dependencies:

```bash
npm install
```

3. Configure environment variables:

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your Groq API key to `.env.local`:

```env
GROQ_API_KEY=gsk_your_groq_api_key_here
```

4. Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

* `GET /api/notes`: Fetches all saved notes ordered by creation timestamp.
* `POST /api/notes`: Accepts `multipart/form-data` with `title` and an audio `file`. Saves audio locally, enqueues transcription and analysis, and stores the note.
* `POST /api/notes/text`: Accepts JSON payload with `title` and `raw_text`. Generates AI insights and stores the note.
* `GET /api/notes/[id]`: Fetches a note by its unique ID.
* `DELETE /api/notes/[id]`: Deletes a note by ID and removes any attached audio file from `data/audio/`.

## Quality Commands

```bash
# Run TypeScript type safety check
npm run typecheck

# Run ESLint check
npm run lint

# Create production build
npm run build
```

## Local Storage Notice

Note records are stored in `data/notes.json` and uploaded audio files are saved in `data/audio/`. Ensure both paths are backed up if you want to retain persistent data across project updates.
