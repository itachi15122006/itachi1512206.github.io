// 1. Card content: add a line here to add a card. Format: [title, description, steps, code]
const content = {
  technology: [
    ["Internet of Things", "Everyday devices that sense, connect and respond."],
    ["Cloud computing", "Running apps and storing data on remote servers."],
    ["Cybersecurity", "Protecting your accounts, devices and data."]
  ],
  programming: [
    ["HTML", "The structure of every web page."],
    ["CSS", "Colours, layout and animation."],
    ["JavaScript", "Makes pages respond to people."],
    ["Python", "Readable language for automation, data and AI."],
    ["C++", "Fast language used in Arduino and robotics."]
  ],
  ai: [
    ["Image classifier", "Teach a model to tell objects apart."],
    ["Line-follower robot", "Use sensors to steer along a track."],
    ["Chatbot", "Build a program that answers questions."]
  ],
  tutorials: [
    ["Blink an LED", "Arduino or ESP8266 basics.", "Select your board and port in Arduino IDE, paste the code and click Upload. The built-in LED blinks.",
     "void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}"],
    ["Your first Python program", "Say hello from the terminal.", "Save this as hello.py, then run: python hello.py",
     'name = input("Your name: ")\nprint("Hello, " + name)']
  ]
};

// 2. Create the cards
function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.appendChild(el);
  return el;
}
for (const [key, items] of Object.entries(content)) {
  const grid = document.querySelector(`[data-list="${key}"]`);
  for (const [title, text, steps, code] of items) {
    const card = add(grid, "article");
    card.className = "card";
    add(card, "h3", title);
    add(card, "p", text);
    if (steps) {
      const more = add(card, "details");
      add(more, "summary", "Show steps");
      add(more, "p", steps);
      add(more, "pre", code);
    }
  }
}

// 3. Search
document.getElementById("search").addEventListener("input", (e) => {
  const term = e.target.value.trim().toLowerCase();
  let found = 0;
  document.querySelectorAll("[data-list]").forEach((grid) => {
    let visible = 0;
    for (const card of grid.children) {
      card.hidden = !card.textContent.toLowerCase().includes(term);
      if (!card.hidden) visible++;
    }
    grid.parentElement.hidden = visible === 0;
    found += visible;
  });
  document.getElementById("searchStatus").textContent = term ? `${found} result(s) found. Scroll down to see them.` : "";
});

// 4. Mobile menu
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName !== "A") return;
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

// Contact and idea forms
for (const form of document.querySelectorAll("#contactForm, #ideaForm")) {
  const statusText = form.querySelector('[role="status"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.action.includes("YOUR_FORM_ID")) {
      statusText.textContent = "The form is not connected yet, so nothing was sent.";
      return;
    }
    statusText.textContent = "Sending…";
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      statusText.textContent = "Sent. Thank you!";
    } catch {
      statusText.textContent = "Not sent. Please try again.";
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
