(() => {
  const revealBtn = document.getElementById("revealBtn");
  const messages = document.getElementById("messages");
  const cards = [...document.querySelectorAll(".message-card")];
  const againBtn = document.getElementById("againBtn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealCards() {
    cards.forEach((card, index) => {
      card.classList.remove("visible");
      window.setTimeout(() => card.classList.add("visible"), index * 380);
    });
  }
  revealBtn.addEventListener("click", () => {
    messages.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    revealCards();
  });
  againBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    cards.forEach(card => card.classList.remove("visible"));
  });

  // Lightweight decorative fireworks canvas. No external library required.
  if (reduceMotion) return;
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, particles = [], rockets = [], lastLaunch = 0;
  const colors = ["#ffd28c", "#ff9fc2", "#b7a6ff", "#9fe9e0", "#fff0bd"];
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize, { passive: true }); resize();

  function launch() {
    const x = w * (.12 + Math.random() * .76);
    rockets.push({ x, y: h + 8, vx: (Math.random() - .5) * 1.2,
      vy: -(5 + Math.random() * 2.5), target: h * (.16 + Math.random() * .42),
      color: colors[Math.floor(Math.random() * colors.length)] });
  }
  function burst(x, y, color) {
    const count = 48 + Math.floor(Math.random() * 28);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4.1;
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: 45 + Math.random() * 28, max: 73, color, radius: .8 + Math.random() * 1.8 });
    }
  }
  function frame(time) {
    ctx.fillStyle = "rgba(13, 5, 18, .18)";
    ctx.fillRect(0, 0, w, h);
    if (time - lastLaunch > 950 + Math.random() * 700) { launch(); lastLaunch = time; }
    rockets = rockets.filter(r => {
      r.x += r.vx; r.y += r.vy; r.vy += .035;
      ctx.beginPath(); ctx.fillStyle = r.color; ctx.arc(r.x, r.y, 2, 0, Math.PI * 2); ctx.fill();
      if (r.y <= r.target || r.vy >= 0) { burst(r.x, r.y, r.color); return false; }
      return true;
    });
    particles = particles.filter(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .045; p.vx *= .985; p.life--;
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
      return p.life > 0;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();