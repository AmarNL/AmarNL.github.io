(function () {
  const root = document.documentElement;
  const VALID_THEMES = ["dark", "light", "terminal", "amber", "sand"];
  const saved = localStorage.getItem("amarnl-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = VALID_THEMES.includes(saved) ? saved : (prefersLight ? "light" : "dark");
  root.setAttribute("data-theme", initial);

  window.initSiteShell = function (activeKey, basePath) {
    const base = basePath || ".";
    const header = document.getElementById("siteHeader");
    if (header) {
      header.className = "topbar";
      header.innerHTML = `
        <div class="topbar-inner">
          <a class="brand" href="${base}/index.html">
            <span class="brand-box"></span>
            <span>AmarNL</span>
          </a>
          <nav class="nav-links" aria-label="Main navigation">
            <a class="nav-link ${activeKey === "home" ? "active" : ""}" href="${base}/index.html">Hub</a>
            <a class="nav-link ${activeKey === "guides" ? "active" : ""}" href="${base}/guides/index.html">App Guides</a>
            <a class="nav-link ${activeKey === "security" ? "active" : ""}" href="${base}/security/index.html">Security</a>
            <a class="nav-link ${activeKey === "about" ? "active" : ""}" href="${base}/about/index.html">About</a>
            <a class="nav-link ${activeKey === "contact" ? "active" : ""}" href="${base}/contact/index.html">Contact</a>
            <select id="themeSelect" class="theme-btn" aria-label="Choose theme">
              <option value="dark">Theme: Nordic Dark</option>
              <option value="light">Theme: Nordic Light</option>
              <option value="terminal">Theme: Terminal</option>
              <option value="amber">Theme: Amber 1999</option>
              <option value="sand">Theme: Warm Sand</option>
            </select>
          </nav>
        </div>
      `;
      const sel = document.getElementById("themeSelect");
      sel.value = root.getAttribute("data-theme") || "dark";
      sel.addEventListener("change", () => {
        const next = sel.value;
        root.setAttribute("data-theme", next);
        localStorage.setItem("amarnl-theme", next);
      });
    }

    const footer = document.getElementById("siteFooter");
    if (footer) {
      footer.className = "footer";
      footer.innerHTML = `
        <span>Amar Rassam (AmarNL) • Open Source &amp; Local-First Tools</span>
        <span>
          <a href="https://github.com/AmarNL" style="color:var(--accent-text);text-decoration:none;">GitHub</a> •
          <a href="https://rassam.nl" style="color:var(--accent-text);text-decoration:none;">rassam.nl</a> •
          <a href="https://amar.rassam.nl" style="color:var(--accent-text);text-decoration:none;">amar.rassam.nl</a>
        </span>
      `;
    }

    // 3D Tilt helper
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.attach3DTilt = function (el, maxTilt = 5) {
      if (reduceMotion || !el) return;
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    };

    const hero = document.getElementById("hero");
    if (hero) window.attach3DTilt(hero, 3);

    // 3D Square-Grid / Cube Constellation Canvas
    const canvas = document.getElementById("bg-canvas");
    if (canvas && !reduceMotion) {
      const ctx = canvas.getContext("2d");
      let w = 0, h = 0, mouseX = 0, mouseY = 0;
      const COUNT = 64;
      const DEPTH = 900;
      const nodes = Array.from({ length: COUNT }, () => ({
        x: (Math.random() - 0.5) * 1600,
        y: (Math.random() - 0.5) * 1000,
        z: Math.random() * DEPTH + 100,
        vz: 0.4 + Math.random() * 0.6
      }));

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / Math.max(w, 1) - 0.5) * 90;
        mouseY = (e.clientY / Math.max(h, 1) - 0.5) * 90;
      });
      resize();

      function tick() {
        const cs = getComputedStyle(root);
        const dotColor = cs.getPropertyValue("--canvas-dot").trim() || "rgba(147,197,253,0.7)";
        const lineColor = cs.getPropertyValue("--canvas-line").trim() || "rgba(99,102,241,0.18)";
        ctx.clearRect(0, 0, w, h);
        const pts = [];

        for (const n of nodes) {
          n.z -= n.vz;
          if (n.z <= 40) {
            n.z = DEPTH;
            n.x = (Math.random() - 0.5) * 1600;
            n.y = (Math.random() - 0.5) * 1000;
          }
          const scale = 420 / n.z;
          const sx = w / 2 + (n.x - mouseX * (1 - n.z / DEPTH)) * scale;
          const sy = h / 2 + (n.y - mouseY * (1 - n.z / DEPTH)) * scale;
          const size = Math.max(2, scale * 3.5);
          pts.push({ sx, sy });
          ctx.fillStyle = dotColor;
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        }

        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].sx - pts[j].sx;
            const dy = pts[i].sy - pts[j].sy;
            if (dx * dx + dy * dy < 14400) {
              ctx.beginPath();
              ctx.moveTo(pts[i].sx, pts[i].sy);
              ctx.lineTo(pts[j].sx, pts[j].sy);
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  };
})();
