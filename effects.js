const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero");

// Moving technology ticker under the hero
const words = "AI ✦ ROBOTICS ✦ IOT ✦ EMBEDDED SYSTEMS ✦ WEB ✦ ELECTRONICS ✦ ";
hero.insertAdjacentHTML("afterend", `<div class="ticker" aria-hidden="true"><div><span>${words.repeat(3)}</span><span>${words.repeat(3)}</span></div></div>`);

// Glow follows the mouse on cards; projects tilt in 3D
document.querySelectorAll(".card, .project, .panel").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--x", x + "px");
    el.style.setProperty("--y", y + "px");
    if (!still && el.classList.contains("project"))
      el.style.transform = `perspective(1000px) rotateX(${(0.5 - y / r.height) * 6}deg) rotateY(${(x / r.width - 0.5) * 6}deg)`;
  });
  el.addEventListener("pointerleave", () => (el.style.transform = ""));
});

if (!still) {
  // Fade sections in while scrolling
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("shown");
      watcher.unobserve(entry.target);
    }
  });
  document.querySelectorAll("main > section:not(.hero)").forEach((s) => {
    s.classList.add("reveal");
    watcher.observe(s);
  });

  // Particle network behind the hero
  const canvas = document.createElement("canvas");
  canvas.className = "network";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const mouse = { x: -999, y: -999 };
  let dots = [];
  function resize() {
    canvas.width = hero.clientWidth;
    canvas.height = hero.clientHeight;
    const count = Math.min(110, Math.floor(canvas.width / 12));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5
    }));
  }
  function line(a, b, max) {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    ctx.strokeStyle = `rgba(0,183,255,${(1 - d / max) * 0.6})`;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.fillStyle = "#7fd8ff";
      ctx.fillRect(p.x, p.y, 2, 2);
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
      line(p, mouse, 200);
    });
    requestAnimationFrame(draw);
  }
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  addEventListener("resize", resize);
  resize();
  draw();
}
