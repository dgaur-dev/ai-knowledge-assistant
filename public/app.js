const chat = document.querySelector("#chat");
const welcome = document.querySelector("#welcome");
const form = document.querySelector("#chatForm");
const input = document.querySelector("#messageInput");
const sendButton = document.querySelector("#sendButton");
const clearButton = document.querySelector("#clearButton");

let messages = [];
let busy = false;

function addMessage(role, content, extraClass = "") {
  welcome?.remove();
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role} ${extraClass}`.trim();

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "✦";

  const body = document.createElement("div");
  body.className = "message-content";
  body.textContent = content;

  wrapper.append(avatar, body);
  chat.append(wrapper);
  chat.scrollTop = chat.scrollHeight;
  return wrapper;
}

async function sendMessage(text) {
  if (busy || !text.trim()) return;
  busy = true;
  sendButton.disabled = true;
  addMessage("user", text);
  messages.push({ role: "user", content: text });

  const typing = addMessage("assistant", "Thinking…", "typing");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "The request failed.");

    typing.classList.remove("typing");
    typing.querySelector(".message-content").textContent = data.reply;
    messages.push({ role: "assistant", content: data.reply });
  } catch (error) {
    typing.classList.add("error");
    typing.classList.remove("typing");
    typing.querySelector(".message-content").textContent = error.message;
    messages.pop();
  } finally {
    busy = false;
    sendButton.disabled = false;
    input.focus();
    chat.scrollTop = chat.scrollHeight;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text || busy) return;
  input.value = "";
  input.style.height = "auto";
  sendMessage(text);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt || ""));
});

clearButton.addEventListener("click", () => {
  messages = [];
  chat.innerHTML = `
    <div class="welcome" id="welcome">
      <div class="welcome-orb">✦</div>
      <h2>What would you like to learn today?</h2>
      <p>Ask a question or choose a starter prompt.</p>
      <div class="suggestions">
        <button class="suggestion" type="button" data-prompt="Explain how large language models work, using a simple example.">How do LLMs work?</button>
        <button class="suggestion" type="button" data-prompt="Explain RAG architecture and show me a practical Node.js example.">Teach me RAG</button>
        <button class="suggestion" type="button" data-prompt="What is the difference between an AI chatbot and an AI agent?">Chatbot vs AI agent</button>
      </div>
    </div>`;
  document.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => sendMessage(button.dataset.prompt || ""));
  });
  input.focus();
});
