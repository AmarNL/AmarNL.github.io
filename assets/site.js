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
            <span>amarnl.github.io</span>
          </a>
          <nav class="nav-links" aria-label="Main navigation">
            <a class="nav-link ${activeKey === "home" ? "active" : ""}" href="${base}/index.html">index</a>
            <a class="nav-link ${activeKey === "guides" ? "active" : ""}" href="${base}/guides/index.html">guides</a>
            <a class="nav-link ${activeKey === "security" ? "active" : ""}" href="${base}/security/index.html">security</a>
            <a class="nav-link ${activeKey === "about" ? "active" : ""}" href="${base}/about/index.html">about</a>
            <a class="nav-link ${activeKey === "contact" ? "active" : ""}" href="${base}/contact/index.html">contact</a>
            <select id="themeSelect" class="theme-btn" aria-label="Choose theme">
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
        <span>AMAR RASSAM // THE HAGUE, NL // EST. 1999</span>
        <span>
          <a href="https://github.com/AmarNL" style="color:var(--accent-text);text-decoration:none;">github</a> /
          <a href="https://rassam.nl" style="color:var(--accent-text);text-decoration:none;">rassam.nl</a> /
          <a href="https://amar.rassam.nl" style="color:var(--accent-text);text-decoration:none;">amar.rassam.nl</a>
        </span>
      `;
    }

    // No-op stub so subpages calling attach3DTilt don't error
    window.attach3DTilt = function () {};
  };
})();
