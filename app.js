const form = document.querySelector("#prompt-form");
const input = document.querySelector("#prompt");
const messages = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const statusMessage = document.querySelector("#status-message");
const sendButton = document.querySelector("#send-button");

function addMessage(role, text, action) {
  welcome.hidden = true;
  const article = document.createElement("article");
  article.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = role === "assistant" ? "✳" : "Y";
  const body = document.createElement("div");
  body.className = "message-body";
  const label = document.createElement("div");
  label.className = "message-role";
  label.textContent = role === "assistant" ? "Studio AI · demo" : "You";
  const content = document.createElement("div");
  content.className = "message-text";
  content.textContent = text;
  body.append(label, content);
  if (action) body.append(createPlan(action));
  article.append(avatar, body);
  messages.append(article);
  article.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function createPlan(action) {
  const card = document.createElement("div");
  card.className = "plan-card";
  const heading = document.createElement("div");
  heading.className = "plan-heading";
  const title = document.createElement("span");
  title.textContent = "Example Studio plan";
  const count = document.createElement("span");
  count.textContent = "Preview only";
  heading.append(title, count);
  const row = document.createElement("div");
  row.className = "action-row";
  const icon = document.createElement("span");
  icon.className = "action-icon";
  icon.textContent = "▰";
  const name = document.createElement("span");
  name.textContent = `Create ${action.name}`;
  const details = document.createElement("span");
  details.className = "action-meta";
  details.textContent = `${action.shape} · ${action.size}`;
  row.append(icon, name, details);
  const footer = document.createElement("div");
  footer.className = "apply-row";
  const note = document.createElement("small");
  note.textContent = "A live app would ask you to review before sending this to Studio.";
  footer.append(note);
  card.append(heading, row, footer);
  return card;
}

function makeReply(prompt) {
  const text = prompt.toLowerCase();
  if (/\b(connect|plugin|studio)\b/.test(text) && !/\b(create|make|build|add|spawn)\b/.test(text)) {
    return {
      message: "This public page is just a preview. The full app runs on your computer, where its local plugin can talk to Roblox Studio.",
    };
  }
  if (!/\b(create|make|build|add|spawn)\b/.test(text)) {
    return {
      message: "I can help plan a build. Try asking me to create a blue platform, add a red sphere, or build a wall. This public page is a demo, so it only shows example plans.",
    };
  }

  const colorNames = ["red", "orange", "yellow", "green", "blue", "purple", "pink", "white", "black"];
  const color = colorNames.find((name) => text.includes(name)) || "blue";
  const shape = /\b(sphere|ball)\b/.test(text) ? "Ball" : /\b(cylinder|column)\b/.test(text) ? "Cylinder" : "Block";
  const nounMatch = text.match(/\b(platform|wall|tower|bridge|tree|house|door|light|sphere|ball|column)\b/);
  const noun = nounMatch ? nounMatch[1] : "part";
  const name = noun[0].toUpperCase() + noun.slice(1);
  const size = noun === "platform" ? "24 × 1 × 24" : shape === "Ball" ? "4 × 4 × 4" : "4 × 2 × 4";
  return {
    message: `Here’s a simple starting plan for a ${color} ${shape.toLowerCase()}. In the full app, you would review this before applying it.`,
    action: { name, shape, size },
  };
}

function submit(value) {
  const prompt = value.trim();
  if (!prompt) return;
  addMessage("user", prompt);
  input.value = "";
  input.style.height = "auto";
  sendButton.disabled = true;
  statusMessage.textContent = "Thinking…";
  window.setTimeout(() => {
    const reply = makeReply(prompt);
    addMessage("assistant", reply.message, reply.action);
    statusMessage.textContent = "";
    sendButton.disabled = false;
    input.focus();
  }, 450);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submit(input.value);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 130)}px`;
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => submit(button.dataset.prompt));
});

document.querySelector("#new-chat").addEventListener("click", () => {
  messages.replaceChildren();
  welcome.hidden = false;
  statusMessage.textContent = "";
  input.focus();
});

document.querySelector("#connection-label").textContent = "Public preview · no Studio connection";
document.querySelector("#connection-dot").classList.add("online");
document.querySelector("#model-label").textContent = "Preview mode";
