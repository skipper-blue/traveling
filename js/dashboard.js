document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  document
    .querySelector(".sidebar-toggle")
    ?.addEventListener("click", () => sidebar?.classList.toggle("open"));

  document.querySelector(".theme-toggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "kintamani-theme",
      document.body.classList.contains("dark") ? "dark" : "light",
    );
  });
  if (localStorage.getItem("kintamani-theme") === "dark")
    document.body.classList.add("dark");

  drawLineChart(
    "applicationChart",
    [20, 35, 28, 52, 48, 72, 60, 86, 76, 98],
    "#0A4D9C",
  );
  drawLineChart("paymentChart", [12, 18, 15, 26, 34, 28, 40], "#F4B400");
});

function drawLineChart(id, values, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const w = rect.width;
  const h = rect.height;
  const pad = 24;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(105,115,134,.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const y = pad + ((h - pad * 2) / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values.map((value, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((value - min) / (max - min || 1)) * (h - pad * 2);
    return [x, y];
  });
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  points.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.stroke();
  });
}
