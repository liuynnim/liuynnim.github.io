// Interactive logic for Nguyen Quang Minh's Online CV
(function () {
  const DATA = window.CV_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("cv_lang") || "vi",
    theme: localStorage.getItem("cv_theme") || "dark",
    skillCategory: "all",
    projectCategory: "all",
    selectedTech: null,
    termTab: "shell",
    expandedWork: { capco: true, "javis-cms": true },
    cmdSelectedIndex: 0,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Helpers
  function getLocale() {
    return DATA[state.lang] || DATA.vi;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeTech(tech) {
    return tech.toLowerCase().replace(/[^a-z0-9+#]/g, "");
  }

  function techMatches(projectTechList, targetTech) {
    if (!targetTech) return true;
    const normTarget = normalizeTech(targetTech);
    return projectTechList.some((t) => {
      const nt = normalizeTech(t);
      return nt === normTarget || nt.includes(normTarget) || normTarget.includes(nt);
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  // Theme & Language
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cv_theme", theme);
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem("cv_lang", lang);
    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    renderAll();
  }

  // Renderers
  function renderMetaAndNav() {
    const t = getLocale();
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    $$(".nav-link").forEach((link) => {
      const key = link.dataset.section;
      if (t.nav[key]) link.textContent = t.nav[key];
    });
    $("#cmd-hint-text").textContent = t.nav.cmdHint;
    $("#print-btn-text").textContent = t.nav.print;
  }

  function renderHero() {
    const t = getLocale();
    const p = DATA.profile;

    $("#hero-status").textContent = t.hero.status;
    $("#hero-greeting").textContent = t.hero.greeting;
    $("#hero-name").textContent = state.lang === "vi" ? p.name : p.nameEn;
    $("#hero-role").textContent = p.role;
    const avatarEl = $("#hero-avatar");
    const lightboxImg = $("#lightbox-avatar-img");
    const displayName = state.lang === "vi" ? p.name : p.nameEn;
    if (avatarEl && p.avatar) {
      avatarEl.src = p.avatar;
      avatarEl.alt = displayName;
    }
    if (lightboxImg && p.avatar) {
      lightboxImg.src = p.avatar;
      lightboxImg.alt = displayName;
    }
    const lbName = $("#lightbox-name");
    const lbRole = $("#lightbox-role");
    if (lbName) lbName.textContent = displayName;
    if (lbRole) lbRole.textContent = p.role;
    const previewTrigger = $("#avatar-preview-trigger");
    if (previewTrigger) {
      previewTrigger.title = state.lang === "vi" ? "Phóng to ảnh chân dung" : "Preview portrait photo";
    }
    $("#copy-email-label").textContent = t.hero.copyEmail;
    $("#github-label").textContent = t.hero.viewGithub;
    $("#hero-pdf-label").textContent = t.hero.downloadPdf;
    $("#terminal-title").textContent = t.hero.terminalTitle;

    const contacts = [
      {
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        html: `<a href="mailto:${p.email}">${p.email}</a>`,
      },
      {
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        html: `<a href="tel:${p.phone}">${p.phone}</a>`,
      },
      {
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
        html: `<span>${escapeHtml(t.hero.location)}</span>`,
      },
      {
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
        html: `<span>${escapeHtml(t.hero.dobLabel)}: ${p.dob} (${escapeHtml(t.hero.gender)})</span>`,
      },
    ];

    $("#hero-contacts").innerHTML = contacts
      .map((c) => `<div class="contact-item">${c.icon}${c.html}</div>`)
      .join("");

    renderTerminal();

    $("#stats-grid").innerHTML = t.stats
      .map(
        (s) => `
        <div class="stat-card">
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
          <div class="stat-sub">${escapeHtml(s.sub)}</div>
        </div>`
      )
      .join("");
  }

  function renderTerminal() {
    const t = getLocale();
    const p = DATA.profile;
    const body = $("#terminal-body");

    $$(".term-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.termTab === state.termTab);
    });

    if (state.termTab === "shell") {
      body.innerHTML = t.hero.terminalLines
        .map(
          (line) => `
          <div class="term-line">
            <div class="term-cmd"><span class="term-prompt">$</span>${escapeHtml(line.cmd)}</div>
            <div class="term-out">${escapeHtml(line.out)}</div>
          </div>`
        )
        .join("");
    } else {
      const jsonObj = {
        name: state.lang === "vi" ? p.name : p.nameEn,
        role: p.role,
        location: t.hero.location,
        coreStack: ["ReactJS", "Next.js", "TypeScript", "ASP.NET Core", "SQL Server"],
        currentCompany: "JAVIS CO., LTD.",
        codeReviewerSince: "2026-03",
        english: "TOEIC 675",
        github: p.github,
      };
      const pretty = JSON.stringify(jsonObj, null, 2)
        .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g, (match) => {
          if (/:$/.test(match)) return `<span class="json-key">${escapeHtml(match)}</span>`;
          return `<span class="json-str">${escapeHtml(match)}</span>`;
        });
      body.innerHTML = `<pre class="term-json">${pretty}</pre>`;
    }
  }

  function renderSectionHeads() {
    const t = getLocale();
    Object.entries(t.sections).forEach(([key, sec]) => {
      const el = $(`#head-${key}`);
      if (!el) return;
      el.innerHTML = `
        <div class="section-tag"><span>// ${escapeHtml(sec.tag)}</span></div>
        <h2 class="section-title">${escapeHtml(sec.title)}</h2>
        <p class="section-subtitle">${escapeHtml(sec.subtitle)}</p>
      `;
    });
    $("#objective-text").textContent = t.objective;
  }

  function renderSkills() {
    const t = getLocale();

    // Category filter bar
    const filterButtons = [
      { id: "all", label: t.allFilterLabel },
      ...t.skillCategories.map((c) => ({ id: c.id, label: c.label })),
    ];

    $("#skill-filter-bar").innerHTML = filterButtons
      .map(
        (btn) => `
        <button type="button" class="filter-pill ${state.skillCategory === btn.id ? "active" : ""}" data-skill-cat="${btn.id}">
          ${escapeHtml(btn.label)}
        </button>`
      )
      .join("");

    // Active tech banner
    const banner = $("#active-tech-banner");
    if (state.selectedTech) {
      banner.classList.remove("hidden");
      $("#active-tech-text").innerHTML = `${escapeHtml(t.activeTechHint)} <strong class="mono">${escapeHtml(state.selectedTech)}</strong>`;
      $("#clear-tech-filter").textContent = t.clearFilter;
    } else {
      banner.classList.add("hidden");
    }

    // Skill cards
    const visibleCats =
      state.skillCategory === "all"
        ? t.skillCategories
        : t.skillCategories.filter((c) => c.id === state.skillCategory);

    $("#skills-grid").innerHTML = visibleCats
      .map(
        (cat) => `
        <div class="skill-group">
          <div class="skill-group-head">
            <h3 class="skill-group-title">${escapeHtml(cat.label)}</h3>
            <span class="skill-count">${cat.items.length}</span>
          </div>
          <div class="tech-tags">
            ${cat.items
              .map((item) => {
                const isSelected = state.selectedTech && normalizeTech(state.selectedTech) === normalizeTech(item);
                return `<button type="button" class="tech-pill clickable ${isSelected ? "selected" : ""}" data-tech="${escapeHtml(item)}">${escapeHtml(item)}</button>`;
              })
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderExperience() {
    const t = getLocale();
    $("#experience-list").innerHTML = t.experience
      .map(
        (exp) => `
        <article class="company-card reveal visible">
          <div class="company-head">
            <div>
              <h3 class="company-name">${escapeHtml(exp.company)}</h3>
              <div class="company-role">${escapeHtml(exp.role)}</div>
            </div>
            <span class="period-badge">${escapeHtml(exp.period)}</span>
          </div>
          <p class="company-summary">${escapeHtml(exp.summary)}</p>
          <div class="highlight-chips">
            ${exp.highlights.map((h) => `<span class="highlight-chip">✓ ${escapeHtml(h)}</span>`).join("")}
          </div>
          <div class="work-projects">
            ${exp.projects
              .map((wp) => {
                const isMatched = state.selectedTech && techMatches(wp.tech, state.selectedTech);
                const isExpanded = state.expandedWork[wp.id] !== false;
                return `
                <div class="work-project ${isMatched ? "highlighted" : ""}">
                  <div class="wp-header">
                    <div>
                      <h4 class="wp-title">${escapeHtml(wp.name)}</h4>
                      <div class="wp-subtitle">${escapeHtml(wp.subtitle)}</div>
                    </div>
                    <span class="project-period">${escapeHtml(wp.period)}</span>
                  </div>
                  <div class="wp-meta">
                    <span>${escapeHtml(wp.role)}</span>
                    <span>${escapeHtml(t.ui.teamLabel)}: ${escapeHtml(wp.teamSize)}</span>
                  </div>
                  <p class="wp-desc">${escapeHtml(wp.description)}</p>
                  <button type="button" class="wp-toggle-btn" data-toggle-work="${wp.id}">
                    ${isExpanded ? "▾ " + escapeHtml(t.ui.collapse) : "▸ " + escapeHtml(t.ui.expand)} (${wp.responsibilities.length})
                  </button>
                  <div class="wp-details ${isExpanded ? "" : "hidden"}">
                    <div class="wp-list-title">${escapeHtml(t.ui.responsibilitiesLabel)}</div>
                    <ul class="bullet-list ${isExpanded ? "" : "collapsed-list"}">
                      ${wp.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
                    </ul>
                  </div>
                  <div class="tech-tags">
                    ${wp.tech
                      .map((tech) => {
                        const isSel = state.selectedTech && normalizeTech(tech) === normalizeTech(state.selectedTech);
                        return `<button type="button" class="tech-pill clickable ${isSel ? "selected" : ""}" data-tech="${escapeHtml(tech)}">${escapeHtml(tech)}</button>`;
                      })
                      .join("")}
                  </div>
                </div>`;
              })
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderProjects() {
    const t = getLocale();

    $("#project-filter-bar").innerHTML = t.projectFilters
      .map(
        (f) => `
        <button type="button" class="filter-pill ${state.projectCategory === f.id ? "active" : ""}" data-proj-cat="${f.id}">
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");

    const filtered = t.projects.filter((proj) => {
      const catOk = state.projectCategory === "all" || proj.category === state.projectCategory;
      const techOk = techMatches(proj.tech, state.selectedTech);
      return catOk && techOk;
    });

    if (!filtered.length) {
      $("#projects-grid").innerHTML = `
        <div class="empty-state">
          <p>${escapeHtml(t.ui.noMatch)}</p>
          <button type="button" class="btn-secondary btn-sm" id="reset-proj-filters" style="margin-top:0.85rem;">
            ${escapeHtml(t.ui.resetFilters)}
          </button>
        </div>`;
      return;
    }

    $("#projects-grid").innerHTML = filtered
      .map((proj, idx) => {
        const spanFull = filtered.length % 2 === 1 && idx === filtered.length - 1 ? "span-full" : "";
        return `
        <article class="project-card ${spanFull}">
          <div class="project-top">
            <span class="project-badge">${escapeHtml(proj.badge)}</span>
            <span class="project-period">${escapeHtml(proj.period)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(proj.name)}</h3>
          <div class="project-role">${escapeHtml(proj.role)}</div>
          <p class="project-desc">${escapeHtml(proj.description)}</p>
          <div class="wp-list-title">${escapeHtml(t.ui.highlightsLabel)}</div>
          <div class="project-highlights">
            ${proj.highlights
              .map(
                (h) => `
                <div class="ph-item">
                  <strong>${escapeHtml(h.title)}</strong>
                  <span>${escapeHtml(h.detail)}</span>
                </div>`
              )
              .join("")}
          </div>
          <div class="tech-tags">
            ${proj.tech
              .map((tech) => {
                const isSel = state.selectedTech && normalizeTech(tech) === normalizeTech(state.selectedTech);
                return `<button type="button" class="tech-pill clickable ${isSel ? "selected" : ""}" data-tech="${escapeHtml(tech)}">${escapeHtml(tech)}</button>`;
              })
              .join("")}
          </div>
        </article>`;
      })
      .join("");
  }

  function renderEducation() {
    const t = getLocale();
    const edu = t.education;
    $("#education-grid").innerHTML = `
      <div class="card">
        <div class="company-head" style="margin-bottom:0.85rem;padding-bottom:0.85rem;">
          <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
          <span class="period-badge">${escapeHtml(edu.period)}</span>
        </div>
        <div class="edu-major">${escapeHtml(edu.major)}</div>
        <p class="edu-degree">${escapeHtml(edu.degree)}</p>
      </div>
      <div class="card">
        <h3 class="edu-school" style="margin-bottom:0.75rem;">${escapeHtml(edu.englishTitle)}</h3>
        <ul class="bullet-list" style="margin-bottom:0;">
          ${edu.englishItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderAll() {
    renderMetaAndNav();
    renderHero();
    renderSectionHeads();
    renderSkills();
    renderExperience();
    renderProjects();
    renderEducation();
  }

  // Command Palette
  function getCommands() {
    const t = getLocale();
    const allTechs = Array.from(
      new Set(t.skillCategories.flatMap((c) => c.items))
    );

    const base = [
      { label: `${t.nav.about} (01)`, tag: "section", run: () => scrollToSection("#about") },
      { label: `${t.nav.education} (02)`, tag: "section", run: () => scrollToSection("#education") },
      { label: `${t.nav.skills} (03)`, tag: "section", run: () => scrollToSection("#skills") },
      { label: `${t.nav.experience} (04)`, tag: "section", run: () => scrollToSection("#experience") },
      { label: `${t.nav.projects} (05)`, tag: "section", run: () => scrollToSection("#projects") },
      { label: t.hero.copyEmail + " (" + DATA.profile.email + ")", tag: "action", run: copyEmail },
      { label: t.hero.downloadPdf, tag: "action", run: () => window.print() },
      {
        label: state.lang === "vi" ? "Switch language to English (EN)" : "Chuyển ngôn ngữ sang Tiếng Việt (VI)",
        tag: "lang",
        run: () => applyLang(state.lang === "vi" ? "en" : "vi"),
      },
      {
        label: state.theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        tag: "theme",
        run: () => applyTheme(state.theme === "dark" ? "light" : "dark"),
      },
      {
        label: "Open GitHub Profile (liuynnim)",
        tag: "link",
        run: () => window.open(DATA.profile.github, "_blank", "noopener"),
      },
    ];

    const techCmds = allTechs.map((tech) => ({
      label: `Filter tech: ${tech}`,
      tag: "skill",
      run: () => {
        state.selectedTech = tech;
        renderSkills();
        renderExperience();
        renderProjects();
        scrollToSection("#projects");
      },
    }));

    return [...base, ...techCmds];
  }

  function scrollToSection(hash) {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function openCmd() {
    const t = getLocale();
    const input = $("#cmd-input");
    input.placeholder = t.ui.cmdPlaceholder;
    input.value = "";
    state.cmdSelectedIndex = 0;
    $("#cmd-backdrop").classList.remove("hidden");
    renderCmdResults("");
    setTimeout(() => input.focus(), 10);
  }

  function closeCmd() {
    $("#cmd-backdrop").classList.add("hidden");
  }

  let currentCmdMatches = [];
  function renderCmdResults(query) {
    const t = getLocale();
    const q = query.trim().toLowerCase();
    const all = getCommands();
    currentCmdMatches = q
      ? all.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q))
      : all.slice(0, 10);

    if (state.cmdSelectedIndex >= currentCmdMatches.length) {
      state.cmdSelectedIndex = 0;
    }

    const container = $("#cmd-results");
    if (!currentCmdMatches.length) {
      container.innerHTML = `<div style="padding:1rem;text-align:center;color:var(--text-muted);font-size:0.88rem;">${escapeHtml(t.ui.cmdNoResults)}</div>`;
      return;
    }

    container.innerHTML = currentCmdMatches
      .map(
        (cmd, i) => `
        <button type="button" class="cmd-item ${i === state.cmdSelectedIndex ? "selected" : ""}" data-cmd-idx="${i}">
          <span>${escapeHtml(cmd.label)}</span>
          <span class="cmd-item-tag">${escapeHtml(cmd.tag)}</span>
        </button>`
      )
      .join("");
  }

  function copyEmail() {
    const email = DATA.profile.email;
    const t = getLocale();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast(`${t.hero.copied} ${email}`));
    } else {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${t.hero.copied} ${email}`);
    }
  }

  // Event Listeners
  function bindEvents() {
    // Theme toggle
    $("#theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Language toggle
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });

    // Print buttons
    $("#print-btn").addEventListener("click", () => window.print());
    $("#hero-print-btn").addEventListener("click", () => window.print());

    // Temporarily clear active filters during print so exported PDF always has full CV
    let savedPrintFilters = null;
    window.addEventListener("beforeprint", () => {
      if (state.skillCategory !== "all" || state.projectCategory !== "all" || state.selectedTech) {
        savedPrintFilters = {
          skillCategory: state.skillCategory,
          projectCategory: state.projectCategory,
          selectedTech: state.selectedTech,
        };
        state.skillCategory = "all";
        state.projectCategory = "all";
        state.selectedTech = null;
        renderSkills();
        renderExperience();
        renderProjects();
      }
    });
    window.addEventListener("afterprint", () => {
      if (savedPrintFilters) {
        state.skillCategory = savedPrintFilters.skillCategory;
        state.projectCategory = savedPrintFilters.projectCategory;
        state.selectedTech = savedPrintFilters.selectedTech;
        savedPrintFilters = null;
        renderSkills();
        renderExperience();
        renderProjects();
      }
    });

    // Copy email
    $("#copy-email-btn").addEventListener("click", copyEmail);

    // Terminal tabs
    $$(".term-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.termTab = btn.dataset.termTab;
        renderTerminal();
      });
    });

    // Mobile menu
    $("#mobile-menu-btn").addEventListener("click", () => {
      $("#nav-links").classList.toggle("open");
    });

    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", () => $("#nav-links").classList.remove("open"));
    });

    // Delegated clicks for filters, tech pills, expand/collapse
    document.addEventListener("click", (e) => {
      const skillCatBtn = e.target.closest("[data-skill-cat]");
      if (skillCatBtn) {
        state.skillCategory = skillCatBtn.dataset.skillCat;
        renderSkills();
        return;
      }

      const projCatBtn = e.target.closest("[data-proj-cat]");
      if (projCatBtn) {
        state.projectCategory = projCatBtn.dataset.projCat;
        renderProjects();
        return;
      }

      const techBtn = e.target.closest("[data-tech]");
      if (techBtn) {
        const clicked = techBtn.dataset.tech;
        state.selectedTech =
          state.selectedTech && normalizeTech(state.selectedTech) === normalizeTech(clicked)
            ? null
            : clicked;
        renderSkills();
        renderExperience();
        renderProjects();
        return;
      }

      if (e.target.closest("#clear-tech-filter") || e.target.closest("#reset-proj-filters")) {
        state.selectedTech = null;
        state.projectCategory = "all";
        renderSkills();
        renderExperience();
        renderProjects();
        return;
      }

      const toggleWorkBtn = e.target.closest("[data-toggle-work]");
      if (toggleWorkBtn) {
        const id = toggleWorkBtn.dataset.toggleWork;
        state.expandedWork[id] = state.expandedWork[id] === false ? true : false;
        renderExperience();
        return;
      }

      const cmdItem = e.target.closest("[data-cmd-idx]");
      if (cmdItem) {
        const idx = Number(cmdItem.dataset.cmdIdx);
        if (currentCmdMatches[idx]) {
          closeCmd();
          currentCmdMatches[idx].run();
        }
      }
    });

    // Avatar lightbox preview
    const openAvatarPreview = () => $("#avatar-backdrop").classList.remove("hidden");
    const closeAvatarPreview = () => $("#avatar-backdrop").classList.add("hidden");

    const avatarTrigger = $("#avatar-preview-trigger");
    if (avatarTrigger) avatarTrigger.addEventListener("click", openAvatarPreview);
    const avatarClose = $("#avatar-close");
    if (avatarClose) avatarClose.addEventListener("click", closeAvatarPreview);
    const avatarBackdrop = $("#avatar-backdrop");
    if (avatarBackdrop) {
      avatarBackdrop.addEventListener("click", (e) => {
        if (e.target.id === "avatar-backdrop") closeAvatarPreview();
      });
    }

    // Command palette triggers & keyboard navigation
    $("#cmd-trigger").addEventListener("click", openCmd);
    $("#cmd-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "cmd-backdrop") closeCmd();
    });

    $("#cmd-input").addEventListener("input", (e) => {
      state.cmdSelectedIndex = 0;
      renderCmdResults(e.target.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if ($("#cmd-backdrop").classList.contains("hidden")) openCmd();
        else closeCmd();
        return;
      }

      if (e.key === "Escape" && !$("#avatar-backdrop").classList.contains("hidden")) {
        closeAvatarPreview();
        return;
      }

      if ($("#cmd-backdrop").classList.contains("hidden")) return;

      if (e.key === "Escape") {
        closeCmd();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentCmdMatches.length) {
          state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % currentCmdMatches.length;
          renderCmdResults($("#cmd-input").value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentCmdMatches.length) {
          state.cmdSelectedIndex =
            (state.cmdSelectedIndex - 1 + currentCmdMatches.length) % currentCmdMatches.length;
          renderCmdResults($("#cmd-input").value);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentCmdMatches[state.cmdSelectedIndex]) {
          const fn = currentCmdMatches[state.cmdSelectedIndex].run;
          closeCmd();
          fn();
        }
      }
    });

    // Scroll reveal & Scroll spy
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    $$(".reveal").forEach((el) => revealObs.observe(el));

    const sections = ["about", "education", "skills", "experience", "projects"];
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            $$(".nav-link").forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spyObs.observe(el);
    });
  }

  // Init
  applyTheme(state.theme);
  applyLang(state.lang);
  bindEvents();
})();
