const root = document.documentElement;
const cursorLayer = document.querySelector(".cursor-light");

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  root.style.setProperty("--scroll-progress", `${Math.min(progress, 100)}%`);
}

window.addEventListener("pointermove", (event) => {
  if (!cursorLayer) return;
  root.style.setProperty("--cursor-x", `${event.clientX}px`);
  root.style.setProperty("--cursor-y", `${event.clientY}px`);
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

function createNetwork(canvas, options = {}) {
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const config = {
    count: options.count ?? 34,
    lineColor: options.lineColor ?? "rgba(27, 127, 122, 0.22)",
    nodeColor: options.nodeColor ?? "rgba(215, 101, 77, 0.58)",
    speed: options.speed ?? 0.18,
  };
  let points = [];
  let width = 0;
  let height = 0;
  let frame = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    points = Array.from({ length: config.count }, (_, index) => ({
      x: (width / config.count) * index + Math.random() * 48,
      y: Math.random() * height,
      radius: 1.4 + Math.random() * 2.6,
      phase: Math.random() * Math.PI * 2,
      drift: 0.4 + Math.random() * 0.8,
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    frame += config.speed;

    points.forEach((point, index) => {
      point.x += Math.sin(frame * 0.01 + point.phase) * point.drift;
      point.y += Math.cos(frame * 0.012 + point.phase) * point.drift;

      if (point.x > width + 30) point.x = -30;
      if (point.x < -30) point.x = width + 30;
      if (point.y > height + 30) point.y = -30;
      if (point.y < -30) point.y = height + 30;

      for (let next = index + 1; next < points.length; next += 1) {
        const other = points[next];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);

        if (distance < 150) {
          context.globalAlpha = 1 - distance / 150;
          context.strokeStyle = config.lineColor;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    });

    context.globalAlpha = 1;
    points.forEach((point) => {
      context.fillStyle = config.nodeColor;
      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

createNetwork(document.querySelector(".system-map"), {
  count: 46,
  speed: 0.24,
});

createNetwork(document.querySelector(".contact-map"), {
  count: 28,
  lineColor: "rgba(251, 248, 241, 0.16)",
  nodeColor: "rgba(142, 224, 215, 0.58)",
  speed: 0.16,
});
