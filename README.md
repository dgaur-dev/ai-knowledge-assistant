# AI Knowledge Assistant

An interactive learning workspace for asking practical questions about AI, software engineering, architecture, and more.

Built with Express and a clean vanilla HTML/CSS/JavaScript interface, AI Knowledge Assistant sends conversations to Groq using an OpenAI-compatible API.

## Demo

<video src="./demos/ai-knowledge-assistant-linkedin-demo.mp4" controls width="540">
  Your browser does not support the video tag.
</video>

[Download or view the LinkedIn demo](./demos/ai-knowledge-assistant-linkedin-demo.mp4)

## What it demonstrates

- A focused, personal AI workspace
- Starter prompts for large language models, RAG, and AI agents
- Natural-language conversational learning
- Groq-powered responses
- A responsive, distraction-free dark interface
- Practical explanations for technical and AI concepts

## Features

- Ask open-ended questions in a continuous chat
- Start quickly with curated starter prompts
- Begin a fresh conversation with **New chat**
- Groq/OpenAI-compatible model integration
- Conversation history limited to the latest 20 messages
- Input and assistant-response validation
- Clear setup and environment-configuration examples

## Tech stack

- Node.js
- Express
- OpenAI Node SDK
- Groq OpenAI-compatible API
- Vanilla JavaScript
- HTML and CSS

## Getting started

### Prerequisites

- Node.js 18 or newer
- A Groq API key

### Installation

```bash
git clone https://github.com/dgaur-dev/ai-knowledge-assistant.git
cd ai-knowledge-assistant
npm install
cp .env.example .env
```

Add your key to `.env`:

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
```

Start the app:

```bash
npm start
```

Open `http://localhost:3000`.

## API

### Health check

```http
GET /api/health
```

### Chat

```http
POST /api/chat
Content-Type: application/json

{
  "messages": [
    {
      "role": "user",
      "content": "Explain how large language models work."
    }
  ]
}
```

## Project structure

```text
ai-knowledge-assistant/
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── demos/
│   └── ai-knowledge-assistant-linkedin-demo.mp4
├── server.js
├── package.json
└── README.md
```

## Configuration

| Variable | Required | Description |
|---|---:|---|
| `PORT` | No | Express server port. Defaults to `3000`. |
| `GROQ_API_KEY` | Yes | Groq API key used for chat requests. |
| `GROQ_MODEL` | No | Groq model identifier. Defaults to `llama-3.3-70b-versatile`. |

Keep API keys in `.env`; do not commit credentials.

## Note

AI responses can contain inaccurate or outdated information. Verify important information independently.
