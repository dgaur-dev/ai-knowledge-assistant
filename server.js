
import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 3000);

const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Groq API client (OpenAI-compatible SDK)
const client = process.env.GROQ_API_KEY
  ? new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: "https://api.groq.com/openai/v1"
    })
  : null;

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    apiKeyConfigured: Boolean(client),
    provider: "Groq",
    model
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "Groq API key is not configured. Add GROQ_API_KEY to your .env file and restart the server."
      });
    }

    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Send at least one message."
      });
    }

    // FIX 1: Keep only the latest 20 messages.
    // FIX 2: Validate user and assistant messages separately.
    // FIX 3: Allow long assistant responses by trimming them.
    const safeMessages = messages.slice(-20).map((message, index) => {
      const role = message?.role;

      const content =
        typeof message?.content === "string"
          ? message.content.trim()
          : "";

      if (!["user", "assistant"].includes(role) || !content) {
        throw new Error(
          `Invalid message at index ${index}: role or content is missing.`
        );
      }

      // User messages must not exceed 8,000 characters.
      if (role === "user" && content.length > 8000) {
        throw new Error(
          "User message cannot exceed 8,000 characters."
        );
      }

      // FIX 4: Trim long assistant responses instead of rejecting them.
      const safeContent =
        role === "assistant" && content.length > 8000
          ? content.slice(-8000)
          : content;

      return {
        role,
        content: safeContent
      };
    });

    const response = await client.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content: [
            "You are a helpful AI learning assistant.",
            "Explain concepts clearly and practically.",
            "When the user asks technical questions, use examples and explain the reasoning.",
            "If you are unsure, say so rather than inventing facts."
          ].join(" ")
        },
        ...safeMessages
      ],
      temperature: 0.7
    });

    const reply =
      response.choices?.[0]?.message?.content ||
      "I couldn't generate a text response. Please try again.";

    res.json({ reply });

  } catch (error) {
    console.error("Chat request failed:", error);

    const status = error?.status || 500;
    const message = error?.message || "Unexpected server error.";

    res.status(status).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`AI Knowledge Assistant running at http://localhost:${port}`);
});
