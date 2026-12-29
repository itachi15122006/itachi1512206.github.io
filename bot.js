// Phantom: a small creature that wanders the site and answers questions
(() => {
const css = `
.pet{position:fixed;left:0;top:0;z-index:30;width:64px;height:74px;border:0;background:none;padding:0;cursor:pointer;transition:transform 4s ease-in-out}
.pet span{display:block;position:relative;width:64px;height:70px;border-radius:32px 32px 8px 8px;background:linear-gradient(160deg,#00b7ff,#0044cc 70%);box-shadow:0 0 28px #00b7ffaa;animation:bob 2s ease-in-out infinite;clip-path:polygon(0 0,100% 0,100% 100%,83% 86%,66% 100%,50% 86%,33% 100%,16% 86%,0 100%)}
.pet span::before{content:"";position:absolute;left:8px;top:14px;width:48px;height:32px;border-radius:50%;background:#05070d}
.pet i{position:absolute;top:26px;left:18px;width:10px;height:6px;border-radius:50%;background:#7fe9ff;box-shadow:0 0 8px #7fe9ff;animation:blink 4s infinite}
.pet i+i{left:36px}
@keyframes bob{50%{translate:0 -8px}}
@keyframes blink{94%{scale:1 .1}}
.chat{position:fixed;right:16px;bottom:16px;z-index:31;width:min(340px,calc(100vw - 32px));height:min(440px,75vh);display:flex;flex-direction:column;background:#0a1022;border:1px solid #00b7ff66;border-radius:18px;box-shadow:0 20px 60px #000a;overflow:hidden}
.chat[hidden]{display:none}
.chat header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#0066ff;color:#fff;font-weight:600}
.chat header button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}
.log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}
.msg{max-width:85%;padding:9px 13px;border-radius:14px;background:#16224a;color:#f2f5ff;font-size:14px}
.msg.me{align-self:flex-end;background:#0066ff}
.msg a{display:block;color:#7fe9ff}
.chat form{display:flex;gap:8px;padding:10px;max-width:none}
.chat input{flex:1;min-width:0;padding:10px}
.chat form button{border:0;border-radius:10px;background:#0066ff;color:#fff;padding:0 16px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.pet{transition:none}.pet span,.pet i{animation:none}}`;
document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
document.body.insertAdjacentHTML("beforeend", `
<button class="pet" aria-label="Open chat"><span><i></i><i></i></span></button>
<div class="chat" role="dialog" aria-label="Phantom chat" hidden>
<header>Phantom assistant <button aria-label="Close chat">×</button></header>
<div class="log" aria-live="polite"></div>
<form><input aria-label="Your question" placeholder="Ask me something" autocomplete="off"><button>Send</button></form>
</div>`);
const pet = document.querySelector(".pet"), chat = document.querySelector(".chat");
const log = chat.querySelector(".log"), input = chat.querySelector("input");

// Wandering
function wander() {
  if (!chat.hidden || pet.matches(":hover")) return;
  const x = 10 + Math.random() * (innerWidth - 90);
  const y = 90 + Math.random() * Math.max(0, innerHeight - 180);
  pet.style.transform = `translate(${x}px, ${y}px)`;
}
pet.style.transform = `translate(${innerWidth - 90}px, ${innerHeight - 100}px)`;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(wander, 5000);

function say(text, mine, url) {
  const m = document.createElement("div");
  m.className = "msg" + (mine ? " me" : "");
  m.textContent = text;
  if (url) {
    const a = document.createElement("a");
    a.href = url;
    a.textContent = "Open →";
    m.appendChild(a);
  }
  log.appendChild(m);
  log.scrollTop = log.scrollHeight;
}

// Answers: [words to look for, reply, link]. Add your own lines here.
const answers = [
  [/\b(hi|hello|hey|namaste)\b|नमस्ते/, "Hello! Ask me about services, projects, tutorials or contact."],
  [/service|सर्विस/, "We cover web, embedded systems, robotics, IoT, AI and electronics prototyping.", "index.html#services"],
  [/project|प्रोजेक्ट/, "Featured projects: Wi-Fi Switch, Distance Meter and Weather Station.", "index.html#projects"],
  [/tutorial|learn|seekh|सीख/, "Our tutorials have steps and code.", "index.html#explore"],
  [/idea|आइडिया/, "Send us your idea with the idea form.", "index.html#idea"],
  [/contact|email|sampark|संपर्क/, "Use the contact form to reach the team.", "index.html#contact"],
  [/password|login|sign|account|लॉगिन|पासवर्ड/, "Sign in, sign up or reset your password here.", "account.html"],
  [/team|about|techphantoms|टीम/, "TechPhantoms: One team. Infinite innovation.", "index.html#about"]
];
function reply(question) {
  const q = question.toLowerCase();
  // Topic pages from details.js
  const topic = typeof D !== "undefined" && Object.keys(D).find((k) => q.includes(k.toLowerCase()));
  if (topic) return say(D[topic][1], false, "detail.html?id=" + encodeURIComponent(topic));
  const hit = answers.find(([words]) => words.test(q));
  if (hit) return say(hit[1], false, hit[2]);
  say("I do not know that yet. You can ask the team.", false, "index.html#contact");
}

pet.addEventListener("click", () => {
  chat.hidden = false;
  pet.hidden = true;
  if (!log.children.length) say("Hi, I am Phantom. How can I help?");
  input.focus();
});
chat.querySelector("header button").addEventListener("click", () => {
  chat.hidden = true;
  pet.hidden = false;
});
chat.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  say(q, true);
  input.value = "";
  reply(q);
});
})();
