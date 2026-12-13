/* Tapcadence public site (#333): starfield/constellation sky canvas, signature cadence planet stage,
   live overlay-running demo, schedule countdown dial, template strip walk, hero parallax,
   scroll reveals, and legal page TOC tracking.
   Every page reads completely without JS. Reduced motion draws one calm static frame and stops.
   All looping effects run only while their element is visible on screen. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("has-js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var lightMode = window.matchMedia("(prefers-color-scheme: light)");
  var hasIO = "IntersectionObserver" in window;

  function still() { return reduce.matches; }
  function token(name, fallback) {
    return (getComputedStyle(doc).getPropertyValue(name) || fallback).trim();
  }
  function onMediaChange(mq, fn) {
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  }
  function onScreen(el, cb) {
    if (!hasIO) { cb(true); return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.isIntersecting); });
    }, { rootMargin: "60px", threshold: 0.05 }).observe(el);
  }
  function fitCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  /* 1. Sky canvas: Nebula starfield (twinkling white stars + subtle scroll parallax) or
        Dawn constellation (violet star points joined by delicate 15% lines). */
  var skyCanvas = document.querySelector(".sky canvas");
  if (skyCanvas) {
    var stars = [], links = [], sky = null, skyRaf = 0;
    var seed = 13;
    function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

    function buildSky() {
      sky = fitCanvas(skyCanvas);
      stars = [];
      links = [];
      var isLight = lightMode.matches;
      var density = isLight ? 14000 : 6400;
      var maxCount = isLight ? 68 : 190;
      var count = Math.max(28, Math.round(Math.min(maxCount, (sky.w * sky.h) / density)));
      seed = 13;
      for (var i = 0; i < count; i++) {
        stars.push({
          x: rand() * sky.w,
          y: rand() * sky.h,
          r: rand() < 0.14 ? 1.5 + rand() * 0.7 : 0.7 + rand() * 0.85,
          a: 0.25 + rand() * 0.65,
          tw: rand() < 0.42 ? 0.55 + rand() * 1.15 : 0,
          ph: rand() * 6.2832,
          depth: 0.02 + rand() * 0.05
        });
      }
      if (isLight) {
        var maxDist = Math.min(180, Math.max(110, sky.w * 0.14));
        for (var a = 0; a < stars.length; a++) {
          for (var b = a + 1; b < stars.length; b++) {
            var dx = stars[a].x - stars[b].x;
            var dy = stars[a].y - stars[b].y;
            if (dx * dx + dy * dy < maxDist * maxDist && links.length < 75) {
              links.push([a, b]);
            }
          }
        }
      }
    }

    function drawSky(t) {
      if (!sky) return;
      var c = sky.ctx;
      var starCol = token("--star", lightMode.matches ? "#5b47e0" : "#ffffff");
      var scrollY = window.scrollY || 0;
      c.clearRect(0, 0, sky.w, sky.h);

      if (lightMode.matches && links.length) {
        c.strokeStyle = starCol;
        c.lineWidth = 1;
        c.globalAlpha = 0.14;
        c.beginPath();
        for (var k = 0; k < links.length; k++) {
          var s1 = stars[links[k][0]];
          var s2 = stars[links[k][1]];
          var y1 = ((s1.y - scrollY * s1.depth) % sky.h + sky.h) % sky.h;
          var y2 = ((s2.y - scrollY * s2.depth) % sky.h + sky.h) % sky.h;
          if (Math.abs(y1 - y2) < 220) {
            c.moveTo(s1.x, y1);
            c.lineTo(s2.x, y2);
          }
        }
        c.stroke();
      }

      c.fillStyle = starCol;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var y = ((s.y - scrollY * s.depth) % sky.h + sky.h) % sky.h;
        var a = (!still() && s.tw) ? s.a * (0.58 + 0.42 * Math.sin((t / 1000) * s.tw + s.ph)) : s.a;
        c.globalAlpha = lightMode.matches ? a * 0.55 : a;
        c.beginPath();
        c.arc(s.x, y, s.r, 0, 6.2832);
        c.fill();
      }
      c.globalAlpha = 1;
    }

    function loopSky(t) {
      drawSky(t);
      skyRaf = requestAnimationFrame(loopSky);
    }

    function syncSky() {
      cancelAnimationFrame(skyRaf);
      skyRaf = 0;
      if (still() || document.hidden) { drawSky(0); return; }
      skyRaf = requestAnimationFrame(loopSky);
    }

    buildSky();
    syncSky();
    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { buildSky(); syncSky(); }, 150);
    });
    document.addEventListener("visibilitychange", syncSky);
    onMediaChange(reduce, syncSky);
    onMediaChange(lightMode, function () { buildSky(); syncSky(); });
  }

  /* 2. Hero pointer lean & gentle scroll parallax (uses separate CSS `translate`). */
  var hero = document.querySelector(".hero");
  var heroStage = document.querySelector(".hero-stage");
  var heroPlanet = document.querySelector(".hero-planet");
  if (hero && heroStage && heroPlanet) {
    var fine = window.matchMedia("(pointer: fine)");
    hero.addEventListener("pointermove", function (e) {
      if (still() || !fine.matches) return;
      var r = hero.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      heroPlanet.style.translate = (dx * 16).toFixed(1) + "px " + (dy * 12).toFixed(1) + "px";
    });
    hero.addEventListener("pointerleave", function () { heroPlanet.style.translate = ""; });
    var scrollRaf = 0;
    window.addEventListener("scroll", function () {
      if (still() || scrollRaf) return;
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = 0;
        var y = window.scrollY;
        if (y < window.innerHeight * 1.15) {
          heroStage.style.translate = "0 " + (y * 0.08).toFixed(1) + "px";
        }
      });
    }, { passive: true });
  }

  /* 3. Five templates strip: soft highlight walks through the 5 templates while visible. */
  var tmplRow = document.querySelector(".tmpl-row");
  if (tmplRow) {
    var tmplItems = Array.prototype.slice.call(tmplRow.querySelectorAll("li"));
    var tmplIdx = 0, tmplTimer = 0, tmplOn = false;
    function syncTmpl() {
      clearInterval(tmplTimer);
      tmplTimer = 0;
      if (still() || !tmplOn || document.hidden) return;
      tmplTimer = setInterval(function () {
        tmplItems[tmplIdx].classList.remove("now");
        tmplIdx = (tmplIdx + 1) % tmplItems.length;
        tmplItems[tmplIdx].classList.add("now");
      }, 2000);
    }
    onScreen(tmplRow, function (v) { tmplOn = v; syncTmpl(); });
    document.addEventListener("visibilitychange", syncTmpl);
    onMediaChange(reduce, syncTmpl);
  }

  /* 4. Play-when-visible toggle for simple CSS-animated stages. */
  document.querySelectorAll("[data-play-css]").forEach(function (el) {
    var vis = false;
    function sync() { el.classList.toggle("play", vis && !document.hidden && !still()); }
    onScreen(el, function (v) { vis = v; sync(); });
    document.addEventListener("visibilitychange", sync);
    onMediaChange(reduce, sync);
  });

  /* 5. Signature Moment: Cadence Stage — numbered planets fire in rhythm with ripples,
        pink comet glides along the orbital path, cycle counter increments live. */
  var cadence = document.querySelector(".cadence-stage");
  if (cadence) {
    var nodes = Array.prototype.slice.call(cadence.querySelectorAll(".cadence-node"));
    var track = cadence.querySelector(".cadence-path-bg");
    var comet = cadence.querySelector(".cadence-comet");
    var trail = cadence.querySelector(".cadence-trail");
    var hudStep = cadence.querySelector("[data-cadence-step]");
    var hudDelay = cadence.querySelector("[data-cadence-delay]");
    var hudCycle = cadence.querySelector("[data-cadence-cycle]");
    var toggleBtn = cadence.querySelector(".cadence-toggle");

    var totalLen = track ? track.getTotalLength() : 0;
    var delays = [472, 488, 464, 496];
    var stepDur = 960;
    var cycle = 14, maxCycle = 20, stepIdx = 1;
    var elapsed = 0, lastT = 0, cadRaf = 0, cadOn = false, userPaused = false;

    function renderStep(idx) {
      nodes.forEach(function (n, k) {
        n.classList.remove("active");
        if (k === idx) {
          void n.getBoundingClientRect();
          n.classList.add("active");
        }
      });
      if (hudStep) hudStep.textContent = "0" + (idx + 1);
      if (hudDelay) hudDelay.textContent = delays[idx] + " ms";
      if (hudCycle) hudCycle.textContent = String(cycle).padStart(2, "0") + "/" + maxCycle;
    }

    function placeComet(progress) {
      if (!track || !comet || !totalLen) return;
      var p = ((progress % 1) + 1) % 1;
      var pt = track.getPointAtLength(p * totalLen);
      comet.setAttribute("transform", "translate(" + pt.x.toFixed(1) + " " + pt.y.toFixed(1) + ")");
      if (trail) {
        var pts = [];
        for (var j = 0; j <= 8; j++) {
          var tp = ((p - j * 0.011) + 1) % 1;
          var q = track.getPointAtLength(tp * totalLen);
          pts.push(q.x.toFixed(1) + "," + q.y.toFixed(1));
        }
        trail.setAttribute("points", pts.join(" "));
      }
    }

    function tickCadence(now) {
      cadRaf = 0;
      if (!cadOn || userPaused || document.hidden || still()) { lastT = 0; return; }
      var dt = lastT ? Math.min(now - lastT, 80) : 0;
      lastT = now;
      elapsed += dt;
      var fullCycleDur = stepDur * nodes.length;
      var prevStep = stepIdx;
      var nextStep = Math.floor((elapsed % fullCycleDur) / stepDur);
      if (nextStep !== prevStep) {
        if (prevStep === nodes.length - 1 && nextStep === 0) {
          cycle = cycle >= maxCycle ? 1 : cycle + 1;
        }
        stepIdx = nextStep;
        renderStep(stepIdx);
      }
      placeComet((elapsed % fullCycleDur) / fullCycleDur);
      cadRaf = requestAnimationFrame(tickCadence);
    }

    function syncCadence() {
      cancelAnimationFrame(cadRaf);
      cadRaf = 0;
      lastT = 0;
      var active = cadOn && !userPaused && !document.hidden && !still();
      cadence.classList.toggle("play", active);
      if (active) {
        cadRaf = requestAnimationFrame(tickCadence);
      } else if (still()) {
        placeComet(0.32);
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (still()) return;
        userPaused = !userPaused;
        var label = userPaused ? toggleBtn.getAttribute("data-play-label") : toggleBtn.getAttribute("data-pause-label");
        toggleBtn.textContent = label;
        toggleBtn.setAttribute("aria-pressed", String(userPaused));
        syncCadence();
      });
    }

    placeComet(0.32);
    onScreen(cadence, function (v) { cadOn = v; syncCadence(); });
    document.addEventListener("visibilitychange", syncCadence);
    onMediaChange(reduce, syncCadence);
  }

  /* 6. Live Overlay-Running Mockup: hops across targets 1 -> 2 -> 3, ticks countdown,
        supports interactive Pause/Resume & Stop buttons. */
  var ovMock = document.querySelector(".overlay-mock");
  if (ovMock) {
    var ovBar = ovMock.querySelector(".overlay-bar");
    var ovTargets = Array.prototype.slice.call(ovMock.querySelectorAll(".ov-target"));
    var ovCycleEl = ovMock.querySelector("[data-ov-cycle]");
    var ovTimeEl = ovMock.querySelector("[data-ov-time]");
    var ovStatusEl = ovMock.querySelector("[data-ov-status]");
    var ovProgEl = ovMock.querySelector(".overlay-progress i");
    var ovPauseBtn = ovMock.querySelector(".ov-pause");
    var ovStopBtn = ovMock.querySelector(".ov-stop");

    var ovCycle = 14, ovSecs = 102, ovIdx = 1, ovTimer = 0, ovOn = false, ovPaused = false;

    function fmtClock(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }
    function renderOverlay() {
      ovTargets.forEach(function (t, i) { t.classList.toggle("active", i === ovIdx); });
      if (ovCycleEl) ovCycleEl.textContent = ovCycle + "/20";
      if (ovTimeEl) ovTimeEl.textContent = fmtClock(ovSecs);
      if (ovProgEl) ovProgEl.style.transform = "scaleX(" + (ovCycle / 20).toFixed(2) + ")";
      if (ovBar) ovBar.classList.toggle("is-paused", ovPaused);
      ovMock.classList.toggle("paused", ovPaused);
      if (ovStatusEl) {
        ovStatusEl.textContent = ovPaused
          ? ovStatusEl.getAttribute("data-paused")
          : ovStatusEl.getAttribute("data-running");
      }
    }
    function syncOverlay() {
      clearInterval(ovTimer);
      ovTimer = 0;
      var run = ovOn && !ovPaused && !document.hidden && !still();
      ovMock.classList.toggle("play", run);
      if (!run) return;
      ovTimer = setInterval(function () {
        ovIdx = (ovIdx + 1) % ovTargets.length;
        if (ovIdx === 0) ovCycle = ovCycle >= 20 ? 1 : ovCycle + 1;
        ovSecs = ovSecs > 5 ? ovSecs - 1 : 120;
        renderOverlay();
      }, 1050);
    }
    if (ovPauseBtn) {
      ovPauseBtn.addEventListener("click", function () {
        ovPaused = !ovPaused;
        ovPauseBtn.setAttribute("aria-pressed", String(ovPaused));
        renderOverlay();
        syncOverlay();
      });
    }
    if (ovStopBtn) {
      ovStopBtn.addEventListener("click", function () {
        ovCycle = 1;
        ovSecs = 120;
        ovIdx = 0;
        ovPaused = false;
        if (ovPauseBtn) ovPauseBtn.setAttribute("aria-pressed", "false");
        renderOverlay();
        syncOverlay();
      });
    }
    onScreen(ovMock, function (v) { ovOn = v; syncOverlay(); });
    document.addEventListener("visibilitychange", syncOverlay);
    onMediaChange(reduce, syncOverlay);
  }

  /* 7. Schedule countdown dial: ticks seconds down live while on screen. */
  var schedCard = document.querySelector(".sched-card");
  if (schedCard) {
    var cdEl = schedCard.querySelector(".sched-countdown");
    var arcEl = schedCard.querySelector(".sched-arc");
    var schedSecs = 2 * 3600 + 14 * 60 + 38;
    var schedTimer = 0, schedOn = false;

    function fmtHMS(total) {
      var h = Math.floor(total / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }
    function syncSched() {
      clearInterval(schedTimer);
      schedTimer = 0;
      if (still() || !schedOn || document.hidden) return;
      schedTimer = setInterval(function () {
        schedSecs = schedSecs > 60 ? schedSecs - 1 : 2 * 3600 + 15 * 60;
        if (cdEl) cdEl.textContent = fmtHMS(schedSecs);
        if (arcEl) {
          var pct = 1 - (schedSecs % 10800) / 10800;
          arcEl.setAttribute("stroke-dashoffset", (100 - Math.max(12, Math.min(92, pct * 100))).toFixed(1));
        }
      }, 1000);
    }
    onScreen(schedCard, function (v) { schedOn = v; syncSched(); });
    document.addEventListener("visibilitychange", syncSched);
    onMediaChange(reduce, syncSched);
  }

  /* 8. Scroll reveals: only animate elements starting below the initial viewport so above-the-fold never flashes. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reveals.length && hasIO && !still()) {
    var vh = window.innerHeight || 800;
    var below = [];
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) {
        el.classList.add("in");
      } else {
        below.push(el);
      }
    });
    doc.classList.add("js");
    if (below.length) {
      var revIO = new IntersectionObserver(function (entries) {
        var parents = [], counts = [];
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var k = parents.indexOf(e.target.parentNode);
          if (k < 0) { k = parents.push(e.target.parentNode) - 1; counts[k] = 0; }
          var n = counts[k]++;
          if (n) {
            e.target.style.transitionDelay = Math.min(n, 5) * 70 + "ms";
            setTimeout(function () { e.target.style.transitionDelay = ""; }, 1100);
          }
          e.target.classList.add("in");
          revIO.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -6% 0px" });
      below.forEach(function (el) { revIO.observe(el); });
    }
    onMediaChange(reduce, function () {
      if (still()) reveals.forEach(function (el) { el.classList.add("in"); });
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* 9. Legal & support pages: collapsible TOC on mobile, active section highlight on scroll. */
  var toc = document.querySelector(".toc");
  if (toc) {
    var det = toc.querySelector("details");
    var wide = window.matchMedia("(min-width: 921px)");
    var tocLinks = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    if (det && !wide.matches) det.open = false;
    tocLinks.forEach(function (a) {
      a.addEventListener("click", function () { if (det && !wide.matches) det.open = false; });
    });
    if (hasIO && tocLinks.length) {
      var byId = {};
      tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
      var secIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          tocLinks.forEach(function (a) { a.classList.remove("on"); a.removeAttribute("aria-current"); });
          var link = byId[e.target.id];
          if (link) { link.classList.add("on"); link.setAttribute("aria-current", "location"); }
        });
      }, { rootMargin: "-84px 0px -68% 0px" });
      Object.keys(byId).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) secIO.observe(el);
      });
    }
  }
})();
