/* A rotatable orthographic atlas. Routes illustrate the web, not visitor locations. */
(() => {
  const globe = document.querySelector("#atlas");
  const g = globe.getContext("2d");
  const { sin, cos, PI, max, min, abs, sqrt } = Math;
  const deg = PI / 180,
    R = 178;
  const ink = "#157e76",
    plum = "#8166b7",
    amber = "#db7735";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const base = document.createElement("canvas");
  let c = base.getContext("2d");
  const points = [];
  function world(lon, lat) {
    return [sin(lon * deg) * cos(lat * deg), sin(lat * deg), cos(lon * deg) * cos(lat * deg)];
  }
  for (const [row, n, segments] of landRows)
    for (const [a, b] of segments) for (let i = a; i <= b; i++) points.push(world((360 * (i + abs(row % 2) * 0.5)) / n - 180, row * 1.22));
  const places = [
    [-122.42, 37.77],
    [-74, 40.71],
    [-0.13, 51.51],
    [-46.63, -23.55],
    [-77.04, -12.05],
    [-99.13, 19.43],
    [3.38, 6.52],
    [18.4, -33.92],
    [37.6, 55.75],
    [77.59, 12.97],
    [139.7, 35.6],
    [103.82, 1.35],
    [151, -33.8],
    [13.4, 52.5],
    [-58.38, -34.6],
    [-123, 49.2],
  ].map((a) => world(...a));
  const arcs = [
    [0, 2, 0.48, ink],
    [0, 3, 0.41, amber],
    [1, 6, 0.45, plum],
    [1, 2, 0.21, ink],
    [5, 4, 0.21, ink],
    [2, 6, 0.26, amber],
    [4, 3, 0.24, ink],
    [3, 7, 0.4, plum],
    [1, 5, 0.22, plum],
    [0, 10, 0.53, plum],
    [2, 9, 0.42, ink],
    [7, 9, 0.29, amber],
    [2, 8, 0.27, plum],
    [9, 10, 0.35, plum],
    [11, 12, 0.32, ink],
    [9, 11, 0.2, ink],
    [10, 12, 0.32, amber],
    [0, 4, 0.28, ink],
    [6, 9, 0.38, plum],
    [8, 10, 0.24, ink],
    [3, 14, 0.18, plum],
    [6, 7, 0.21, ink],
    [0, 1, 0.21, amber],
    [12, 14, 0.6, amber],
    [11, 10, 0.24, ink],
    [15, 1, 0.23, ink],
    [13, 1, 0.43, amber],
  ];
  let yaw = -48,
    pitch = 23,
    drag = null,
    dpi = 1;
  let cy,
    sy,
    cp,
    sp,
    paths = [];
  function project(v) {
    const [x, y, z] = v,
      f = z * cy + x * sy;
    return [(x * cy - z * sy) * R, (f * sp - y * cp) * R, f * cp + y * sp];
  }
  function disk(x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function curve(path, color, width, dashed = []) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.setLineDash(dashed);
    c.beginPath();
    let showing = false;
    for (const p of path) {
      if (!p) {
        showing = false;
        continue;
      }
      if (!showing) c.moveTo(p[0], p[1]);
      else c.lineTo(p[0], p[1]);
      showing = true;
    }
    c.stroke();
    c.setLineDash([]);
  }
  const rings = [
    { a: 247, b: 61, tilt: -0.29, col: "#368f86", dashes: [2, 4] },
    { a: 217, b: 80, tilt: 0.44, col: "#b9ac96", dashes: [1.5, 4.2] },
  ];
  function orbital(o, t) {
    const x = o.a * cos(t),
      y = o.b * sin(t);
    return [x * cos(o.tilt) - y * sin(o.tilt), x * sin(o.tilt) + y * cos(o.tilt)];
  }
  function ringsAt(front) {
    rings.forEach((o, j) => {
      const start = front ? 0 : PI;
      curve(
        Array.from({ length: 161 }, (_, i) => orbital(o, start + (i / 160) * PI)),
        o.col,
        0.9,
        o.dashes
      );
      for (const [pos, color, size] of j
        ? [
            [0.18, plum, 3.8],
            [1.13, ink, 3.8],
          ]
        : [
            [0.089, ink, 4.2],
            [1.16, amber, 4.2],
            [0.86, plum, 3],
          ]) {
        if (front !== pos < 1) continue;
        const [x, y] = orbital(o, pos * PI);
        disk(x, y, size + 1.6, "#fbfaf5");
        disk(x, y, size, color);
      }
    });
  }
  function draw() {
    c = base.getContext("2d");
    paths = [];
    cy = cos(yaw * deg);
    sy = sin(yaw * deg);
    cp = cos(pitch * deg);
    sp = sin(pitch * deg);
    c.setTransform(dpi, 0, 0, dpi, 0, 0);
    c.clearRect(0, 0, 530, 458);
    c.translate(265, 232);
    c.lineCap = "round";
    ringsAt(false);
    c.save();
    c.rotate(-0.16);
    const shade = c.createRadialGradient(-64, -89, 28, -34, -48, 236);
    shade.addColorStop(0, "#fcfcf6");
    shade.addColorStop(0.64, "#f3f7ef");
    shade.addColorStop(0.91, "#e1eeea");
    shade.addColorStop(1, "#c9e2dd");
    disk(0, 0, R, shade);
    c.lineWidth = 0.85;
    c.strokeStyle = "#92b9af";
    c.stroke();
    function line(at) {
      const samples = [];
      for (let i = 0; i <= 200; i++) {
        const pos = project(world(...at(i / 200)));
        samples.push(pos[2] >= 0 ? pos : null);
      }
      curve(samples, "#bfd6cc", 0.52);
    }
    for (let lat = -75; lat <= 75; lat += 15) line((t) => [360 * t, lat]);
    for (let lon = -180; lon < 180; lon += 15) line((t) => [lon, 180 * t - 90]);
    c.save();
    c.beginPath();
    c.arc(0, 0, R, 0, 2 * PI);
    c.clip();
    const land = c.createLinearGradient(-115, -155, 135, 150);
    land.addColorStop(0, "#297d73");
    land.addColorStop(0.55, "#1d6d64");
    land.addColorStop(1, "#125049");
    c.fillStyle = land;
    c.beginPath();
    for (const pt of points) {
      const [x, y, z] = project(pt);
      if (z <= 0) continue;
      const r = 1.36 * (0.52 + 0.48 * sqrt(z));
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, 2 * PI);
    }
    c.fill();
    c.restore();
    const locations = places.map(project);
    const nodes = new Map();
    for (const [a, b, height, color] of arcs) {
      if (locations[a][2] < -0.04 || locations[b][2] < -0.04) continue;
      const path = [];
      for (let i = 0; i <= 90; i++) {
        const t = i / 90;
        const v = places[a].map((x, k) => x * (1 - t) + places[b][k] * t);
        const scale = (1 + height * sin(t * PI)) / Math.hypot(...v);
        path.push(project(v.map((x) => x * scale)));
      }
      curve(path, "#fffff8a6", 2.45);
      curve(path, color, 1.1);
      nodes.set(a, color);
      nodes.set(b, color);
      paths.push([path, color]);
    }
    for (const [k, col] of nodes) {
      const [x, y, z] = locations[k];
      if (z < 0) continue;
      const color = k === 0 ? amber : col;
      const size = k === 0 ? 5.4 : 3.85;
      disk(x, y, size * 2.35, color + "2a");
      disk(x, y, size + 1.45, "#fcfcf4");
      disk(x, y, size, color);
    }
    c.restore();
    ringsAt(true);
    paint(performance.now());
  }
  function paint(time) {
    c = g;
    c.resetTransform();
    c.clearRect(0, 0, globe.width, globe.height);
    c.drawImage(base, 0, 0);
    c.setTransform(dpi, 0, 0, dpi, 0, 0);
    c.translate(265, 232);
    c.rotate(-0.16);
    if (!motion.matches)
      paths.forEach(([path, color], j) => {
        if (j % 2) return;
        const f = ((time / (4800 + (j % 5) * 630) + 0.26 * j) % 1) * 90;
        const i = Math.floor(f),
          p = path[i],
          q = path[i + 1];
        const x = p[0] + (f - i) * (q[0] - p[0]),
          y = p[1] + (f - i) * (q[1] - p[1]);
        disk(x, y, 3, "#fffefa");
        disk(x, y, 2, color);
      });
  }
  function resize() {
    dpi = max(1.6, min(3, ((devicePixelRatio * globe.clientWidth) / 530) * 1.4));
    globe.width = base.width = Math.ceil(530 * dpi);
    globe.height = base.height = Math.ceil(458 * dpi);
    draw();
  }
  let visible = true,
    frame = 0,
    last = 0;
  function tick(now) {
    if (visible && !motion.matches) {
      if (now - last > 34) {
        paint(now);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
  }
  function refresh() {
    cancelAnimationFrame(frame);
    paint(performance.now());
    if (visible && !motion.matches) frame = requestAnimationFrame(tick);
  }
  globe.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    drag = [e.clientX, e.clientY, yaw, pitch];
    globe.setPointerCapture(e.pointerId);
  });
  globe.addEventListener("pointermove", (e) => {
    if (!drag || !globe.hasPointerCapture(e.pointerId)) return;
    yaw = drag[2] - ((e.clientX - drag[0]) * 180) / globe.clientWidth;
    pitch = max(-70, min(70, drag[3] + ((e.clientY - drag[1]) * 150) / globe.clientWidth));
    draw();
  });
  globe.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  globe.addEventListener("dblclick", () => {
    yaw = -48;
    pitch = 23;
    draw();
  });
  globe.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") yaw -= 15;
    else if (e.key === "ArrowLeft") yaw += 15;
    else if (e.key === "Home") {
      yaw = -48;
      pitch = 23;
    } else return;
    e.preventDefault();
    draw();
  });
  resize();
  new ResizeObserver(resize).observe(globe);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(globe);
  motion.addEventListener("change", refresh);
})();
