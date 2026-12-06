(function () {
  const root = document.documentElement;
  const VALID_THEMES = ["mytheme", "dark", "light", "terminal", "amber", "sand"];
  const savedTheme = localStorage.getItem("amarnl-theme");
  root.setAttribute("data-theme", VALID_THEMES.includes(savedTheme) ? savedTheme : "mytheme");

  const VALID_FX = ["extreme", "subtle", "off"];
  const savedFx = localStorage.getItem("amarnl-fx");
  let fxMode = VALID_FX.includes(savedFx) ? savedFx : "extreme";

  function applyFxClass() {
    document.body.classList.toggle("fx-off", fxMode === "off");
  }

  window.initSiteShell = function (activeKey, basePath) {
    const base = basePath || ".";
    applyFxClass();

    const header = document.getElementById("siteHeader");
    if (header) {
      header.className = "topbar";
      header.innerHTML = `
        <div class="topbar-inner">
          <a class="brand" href="${base}/index.html">
            <span class="brand-box"></span>
            <span>amarnl.github.io</span>
          </a>
          <nav class="nav-links" aria-label="Main navigation">
            <a class="nav-link ${activeKey === "home" ? "active" : ""}" href="${base}/index.html">index</a>
            <a class="nav-link ${activeKey === "guides" ? "active" : ""}" href="${base}/guides/index.html">guides</a>
            <a class="nav-link ${activeKey === "security" ? "active" : ""}" href="${base}/security/index.html">security</a>
            <a class="nav-link ${activeKey === "about" ? "active" : ""}" href="${base}/about/index.html">about</a>
            <a class="nav-link ${activeKey === "contact" ? "active" : ""}" href="${base}/contact/index.html">contact</a>
            <select id="fxSelect" class="theme-btn" aria-label="3D Effects">
              <option value="extreme">fx: extreme</option>
              <option value="subtle">fx: subtle</option>
              <option value="off">fx: off</option>
            </select>
            <button id="bgOnlyBtn" class="theme-btn" type="button" title="Hide content to view 3D background">bg: only</button>
            <select id="themeSelect" class="theme-btn" aria-label="Choose theme">
              <option value="mytheme">theme: MyTheme</option>
              <option value="dark">theme: nordic-dark</option>
              <option value="light">theme: nordic-light</option>
              <option value="terminal">theme: terminal</option>
              <option value="amber">theme: amber-1999</option>
              <option value="sand">theme: warm-sand</option>
            </select>
          </nav>
        </div>
      `;

      const sel = document.getElementById("themeSelect");
      sel.value = root.getAttribute("data-theme") || "mytheme";
      sel.addEventListener("change", () => {
        root.setAttribute("data-theme", sel.value);
        localStorage.setItem("amarnl-theme", sel.value);
      });

      const fxSel = document.getElementById("fxSelect");
      fxSel.value = fxMode;
      fxSel.addEventListener("change", () => {
        fxMode = fxSel.value;
        localStorage.setItem("amarnl-fx", fxMode);
        applyFxClass();
      });

      const bgBtn = document.getElementById("bgOnlyBtn");
      bgBtn.addEventListener("click", () => {
        const active = document.body.classList.toggle("bg-only");
        bgBtn.textContent = active ? "show site" : "bg: only";
      });
    }

    const footer = document.getElementById("siteFooter");
    if (footer) {
      footer.className = "footer";
      footer.innerHTML = `
        <span>AMAR RASSAM // THE HAGUE, NL // EST. 1999</span>
        <span>
          <a href="https://github.com/AmarNL" style="color:var(--accent-text);text-decoration:none;">github</a> /
          <a href="https://rassam.nl" style="color:var(--accent-text);text-decoration:none;">rassam.nl</a> /
          <a href="https://amar.rassam.nl" style="color:var(--accent-text);text-decoration:none;">amar.rassam.nl</a>
        </span>
      `;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function makeDraggable(el) {
      let dragging = false, ox = 0, oy = 0;
      el.addEventListener("pointerdown", (e) => {
        dragging = true;
        const rect = el.getBoundingClientRect();
        ox = e.clientX - rect.left;
        oy = e.clientY - rect.top;
        el.style.right = "auto";
        el.style.bottom = "auto";
        el.style.left = `${rect.left}px`;
        el.style.top = `${rect.top}px`;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        el.style.left = `${Math.max(8, Math.min(window.innerWidth - 84, e.clientX - ox))}px`;
        el.style.top = `${Math.max(60, Math.min(window.innerHeight - 94, e.clientY - oy))}px`;
      });
      el.addEventListener("pointerup", () => { dragging = false; });
    }

    if (!reduceMotion && !document.getElementById("svgToy1")) {
      const toy1 = document.createElement("div");
      toy1.id = "svgToy1";
      toy1.className = "svg-toy";
      toy1.style.right = "18px";
      toy1.style.bottom = "18px";
      toy1.title = "Drag me!";
      toy1.innerHTML = `
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect x="6" y="6" width="52" height="52" stroke="var(--border)" stroke-width="1.5"/>
          <rect class="svg-spin" x="14" y="14" width="36" height="36" stroke="var(--accent)" stroke-width="1.8"/>
          <rect class="svg-spin-rev svg-dash" x="21" y="21" width="22" height="22" stroke="var(--accent-2)" stroke-width="1.6"/>
          <rect x="29" y="29" width="6" height="6" fill="var(--accent)"/>
        </svg>
        <div class="svg-toy-label">DRAG // GYRO</div>
      `;
      document.body.appendChild(toy1);
      makeDraggable(toy1);

      const toy2 = document.createElement("div");
      toy2.id = "svgToy2";
      toy2.className = "svg-toy";
      toy2.style.right = "18px";
      toy2.style.bottom = "122px";
      toy2.title = "Drag me!";
      toy2.innerHTML = `
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <line x1="6" y1="32" x2="58" y2="32" stroke="var(--border)" stroke-width="1"/>
          <line x1="32" y1="6" x2="32" y2="58" stroke="var(--border)" stroke-width="1"/>
          <polyline class="svg-dash" points="6,32 16,18 26,44 36,14 46,48 58,32" stroke="var(--accent)" stroke-width="2" fill="none"/>
          <rect x="29" y="29" width="6" height="6" stroke="var(--accent-2)" stroke-width="1.5"/>
        </svg>
        <div class="svg-toy-label">DRAG // WAVE</div>
      `;
      document.body.appendChild(toy2);
      makeDraggable(toy2);
    }

    const canvas = document.getElementById("bg-canvas");
    if (canvas && !reduceMotion) {
      const ctx = canvas.getContext("2d");
      let w = 0, h = 0;
      let camX = 0, camY = 0, targetCamX = 0, targetCamY = 0;
      let scrollOffset = 0;

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", (e) => {
        targetCamX = (e.clientX / Math.max(w, 1) - 0.5) * 2.2;
        targetCamY = (e.clientY / Math.max(h, 1) - 0.5) * 1.5;
      });
      window.addEventListener("scroll", () => {
        scrollOffset = window.scrollY * 0.003;
      });
      resize();

      const verts4D = [];
      for (let i = 0; i < 16; i++) {
        verts4D.push([(i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1, (i & 8) ? 1 : -1]);
      }
      const edges4D = [];
      for (let i = 0; i < 16; i++) {
        for (let b = 0; b < 4; b++) {
          const j = i ^ (1 << b);
          if (i < j) edges4D.push([i, j]);
        }
      }

      let t = 0;
      let spinBoost = 0;
      const ripples = [];

      const hud = document.createElement("div");
      hud.className = "bg-hud";
      hud.textContent = "SPACE // CLICK ANYWHERE TO PULSE";
      document.body.appendChild(hud);

      document.addEventListener("click", (e) => {
        if (fxMode === "off") return;
        if (e.target.closest("a, button, input, select, .card, .group-block, .side-box, .panel, .topbar, .svg-toy")) return;
        const nx = (e.clientX / Math.max(w, 1) - 0.5) * 16;
        const nz = 3.2 + (1 - e.clientY / Math.max(h, 1)) * 6;
        ripples.push({ sx: e.clientX, sy: e.clientY, gx: nx, gz: nz, born: t });
        spinBoost = Math.min(spinBoost + 0.12, 0.28);
        hud.textContent = `SHOCKWAVE @ ${e.clientX},${e.clientY} // 4D OVERDRIVE`;
      });

      function projectTesseract(aXW, aYW, aXZ, scaleMult, zBase, strokeCol, alpha, lineW) {
        const pts = verts4D.map(([vx, vy, vz, vw]) => {
          const x1 = vx * Math.cos(aXW) - vw * Math.sin(aXW);
          const w1 = vx * Math.sin(aXW) + vw * Math.cos(aXW);
          const y1 = vy * Math.cos(aYW) - w1 * Math.sin(aYW);
          const w2 = vy * Math.sin(aYW) + w1 * Math.cos(aYW);
          const x2 = x1 * Math.cos(aXZ) - vz * Math.sin(aXZ);
          const z1 = x1 * Math.sin(aXZ) + vz * Math.cos(aXZ);

          const wDist = 2.6 - w2;
          const x3 = x2 / wDist;
          const y3 = y1 / wDist;
          const z3 = z1 / wDist + zBase;
          const scale = Math.min(w, h) * scaleMult;
          return [
            w * 0.5 + (x3 - camX * 0.4) * (scale / z3),
            h * 0.46 + (y3 - camY * 0.4) * (scale / z3)
          ];
        });

        ctx.save();
        ctx.strokeStyle = strokeCol;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lineW;
        for (const [i, j] of edges4D) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
        ctx.fillStyle = strokeCol;
        ctx.globalAlpha = Math.min(1, alpha + 0.25);
        for (const [sx, sy] of pts) ctx.fillRect(sx - 2, sy - 2, 4, 4);
        ctx.restore();
      }

      function drawWavePlane(ySign, amp, cols, rows, strokeCol, alpha) {
        const projGrid = [];
        for (let r = 0; r < rows; r++) {
          const rowPts = [];
          const z = 1.4 + r * 0.58;
          for (let c = 0; c < cols; c++) {
            const gx = (c - cols / 2 + 0.5) * 1.18;
            let wave = Math.sin(gx * 0.8 + t * 1.8) * Math.cos(z * 0.9 - t * 1.3 + scrollOffset) * amp;
            for (const rp of ripples) {
              const age = t - rp.born;
              if (age < 3.8) {
                const dist = Math.hypot(gx - rp.gx, z - rp.gz);
                const ring = Math.exp(-Math.pow(dist - age * 4.5, 2) * 0.75);
                wave -= ring * (1 - age / 3.8) * (amp * 2.6);
              }
            }
            const gy = ySign * (1.45 + wave);
            const fov = Math.min(w, h) * 0.78;
            rowPts.push([
              w * 0.5 + ((gx - camX * 1.5) / z) * fov,
              h * 0.5 + ((gy - camY * 1.0) / z) * fov
            ]);
          }
          projGrid.push(rowPts);
        }

        ctx.save();
        ctx.strokeStyle = strokeCol;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1;
        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const [x, y] = projGrid[r][c];
            if (c === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            const [x, y] = projGrid[r][c];
            if (r === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      function frame() {
        if (fxMode === "off") {
          ctx.clearRect(0, 0, w, h);
          requestAnimationFrame(frame);
          return;
        }

        const isExtreme = fxMode === "extreme";
        t += (isExtreme ? 0.017 : 0.01) + spinBoost;
        spinBoost *= 0.95;
        camX += (targetCamX - camX) * 0.06;
        camY += (targetCamY - camY) * 0.06;

        const cs = getComputedStyle(root);
        const accent = cs.getPropertyValue("--accent").trim() || "#f2b33d";
        const accent2 = cs.getPropertyValue("--accent-2").trim() || "#d9a066";
        const border = cs.getPropertyValue("--border").trim() || "#4a3959";

        ctx.clearRect(0, 0, w, h);

        // Wave planes (floor + mirrored ceiling in extreme mode!)
        drawWavePlane(1, isExtreme ? 0.52 : 0.3, isExtreme ? 22 : 16, isExtreme ? 16 : 12, border, isExtreme ? 0.48 : 0.32);
        if (isExtreme) {
          drawWavePlane(-1, 0.45, 22, 16, border, 0.34);
        }

        // Click shockwaves (triple nested squares in extreme mode)
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          const age = t - rp.born;
          if (age > 3.8) { ripples.splice(i, 1); continue; }
          const rings = isExtreme ? [0, 35, 70] : [0];
          for (const offset of rings) {
            const size = Math.max(4, 16 + age * 175 - offset);
            ctx.save();
            ctx.strokeStyle = offset === 35 ? accent : accent2;
            ctx.globalAlpha = Math.max(0, (1 - age / 3.8) * 0.65);
            ctx.lineWidth = 1.6;
            ctx.strokeRect(rp.sx - size / 2, rp.sy - size / 2, size, size);
            ctx.restore();
          }
        }

        // Outer 4D Tesseract
        projectTesseract(
          t * 0.8 + camX * 0.7,
          t * 0.6 + camY * 0.7,
          t * 0.5 + scrollOffset,
          isExtreme ? 1.08 : 0.82,
          isExtreme ? 3.2 : 3.7,
          accent,
          isExtreme ? 0.42 : 0.25,
          isExtreme ? 1.8 : 1.3
        );

        // Inner Counter-Rotating 4D Tesseract (extreme mode)
        if (isExtreme) {
          projectTesseract(
            -t * 1.15 - camX * 0.9,
            -t * 0.9 + camY * 0.9,
            -t * 0.7 - scrollOffset,
            0.62,
            2.9,
            accent2,
            0.38,
            1.4
          );
        }

        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    window.attach3DTilt = function () {};
  };
})();
