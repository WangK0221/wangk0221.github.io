(function () {
  var canvas = document.getElementById("sky");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var stars = [];
  var nodes = [];
  var width = 0;
  var height = 0;
  var raf = 0;
  var running = false;
  var pointer = { x: -9999, y: -9999, active: false };
  var glowRadius = 210;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function wrap(point) {
    if (point.x < -24) point.x = width + 24;
    if (point.x > width + 24) point.x = -24;
    if (point.y < -24) point.y = height + 24;
    if (point.y > height + 24) point.y = -24;
  }

  function glowAt(x, y) {
    var dx;
    var dy;
    var dist;
    var t;
    if (!pointer.active) return 0;
    dx = x - pointer.x;
    dy = y - pointer.y;
    dist = Math.sqrt(dx * dx + dy * dy);
    if (dist >= glowRadius) return 0;
    t = 1 - dist / glowRadius;
    return t * t;
  }

  function seed() {
    var area = width * height;
    var starCount = Math.round(Math.min(88, Math.max(34, area / 19000)));
    var nodeCount = Math.round(Math.min(44, Math.max(18, area / 34000)));
    var i;

    stars = [];
    nodes = [];

    for (i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(0.35, 1.15),
        a: rand(0.16, 0.48),
        vx: rand(-0.035, 0.035),
        vy: rand(-0.028, 0.028)
      });
    }

    for (i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: rand(-0.11, 0.11),
        vy: rand(-0.09, 0.09)
      });
    }
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    draw();
  }

  function step() {
    stars.forEach(function (star) {
      star.x += star.vx;
      star.y += star.vy;
      wrap(star);
    });
    nodes.forEach(function (node) {
      node.x += node.vx;
      node.y += node.vy;
      wrap(node);
    });
  }

  function drawGlow() {
    var glow;
    if (!pointer.active) return;
    glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, glowRadius);
    glow.addColorStop(0, "rgba(143, 233, 255, 0.18)");
    glow.addColorStop(0.42, "rgba(69, 202, 232, 0.08)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(pointer.x - glowRadius, pointer.y - glowRadius, glowRadius * 2, glowRadius * 2);
  }

  function draw() {
    var maxDist = Math.min(168, Math.max(108, width * 0.1));
    var maxLinks = 3;
    var links = [];
    var i;
    var j;

    ctx.clearRect(0, 0, width, height);
    drawGlow();

    stars.forEach(function (star) {
      var lit = glowAt(star.x, star.y);
      ctx.beginPath();
      ctx.fillStyle = "rgba(214, 232, 238," + Math.min(0.95, star.a + lit * 0.55) + ")";
      ctx.arc(star.x, star.y, star.r + lit * 0.7, 0, Math.PI * 2);
      ctx.fill();
    });

    for (i = 0; i < nodes.length; i++) links[i] = 0;

    for (i = 0; i < nodes.length; i++) {
      for (j = i + 1; j < nodes.length; j++) {
        var dx;
        var dy;
        var dist;
        var alpha;
        var lit;
        if (links[i] >= maxLinks || links[j] >= maxLinks) continue;
        dx = nodes[i].x - nodes[j].x;
        dy = nodes[i].y - nodes[j].y;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > maxDist) continue;
        lit = Math.max(glowAt(nodes[i].x, nodes[i].y), glowAt(nodes[j].x, nodes[j].y), glowAt((nodes[i].x + nodes[j].x) / 2, (nodes[i].y + nodes[j].y) / 2));
        alpha = 0.12 + (1 - dist / maxDist) * 0.34 + lit * 0.5;
        ctx.strokeStyle = "rgba(69, 202, 232," + Math.min(0.92, alpha) + ")";
        ctx.lineWidth = 1 + lit * 0.6;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
        links[i] += 1;
        links[j] += 1;
      }
    }

    nodes.forEach(function (node) {
      var lit = glowAt(node.x, node.y);
      ctx.beginPath();
      ctx.fillStyle = "rgba(186, 236, 246," + Math.min(1, 0.78 + lit * 0.22) + ")";
      ctx.arc(node.x, node.y, 1.45 + lit * 1.1, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function loop() {
    if (!running) return;
    step();
    draw();
    raf = window.requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function start() {
    if (reduce.matches) {
      stop();
      draw();
      return;
    }
    if (document.hidden || running) return;
    running = true;
    loop();
  }

  function setPointer(event) {
    if (!finePointer.matches || event.pointerType === "touch") {
      pointer.active = false;
      return;
    }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
    if (!running) draw();
  }

  function clearPointer() {
    pointer.active = false;
    if (!running) draw();
  }

  resize();
  start();

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", setPointer, { passive: true });
  window.addEventListener("pointerleave", clearPointer);
  document.addEventListener("mouseleave", clearPointer);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
  if (reduce.addEventListener) reduce.addEventListener("change", start);
  else if (reduce.addListener) reduce.addListener(start);
})();
