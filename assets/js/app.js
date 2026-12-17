(function () {
  "use strict";

  const data = window.SITE_CONTENT;
  if (!data) return;

  const ICONS = {
    scholar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    ucsf:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightAuthor(authorsText) {
    const safe = escapeHtml(authorsText);
    return safe.replace(
      /(Mariana R\. Neves|Mariana Raniere Neves|Mariana Raniere|M\. R\. Neves|M\. Neves)/g,
      "<strong>$1</strong>"
    );
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     1. Header Quick Links & Hero Content
     ------------------------------------------------------------------------ */
  function renderHeaderAndHero() {
    const { profile } = data;

    const headerActions = document.getElementById("header-social-actions");
    if (headerActions) {
      const quickLinks = [
        { key: "scholar", label: "Google Scholar", href: profile.links.scholar },
        { key: "github", label: "GitHub", href: profile.links.github },
        { key: "linkedin", label: "LinkedIn", href: profile.links.linkedin },
        { key: "email", label: "Email Mariana", href: `mailto:${profile.email}` }
      ].filter((item) => item.href);

      headerActions.innerHTML = quickLinks
        .map(
          (item) => `
          <a
            href="${escapeHtml(item.href)}"
            class="icon-btn"
            aria-label="${escapeHtml(item.label)}"
            title="${escapeHtml(item.label)}"
            ${item.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}
          >${ICONS[item.key]}</a>`
        )
        .join("");
    }

    const kicker = document.getElementById("hero-kicker");
    if (kicker) kicker.textContent = profile.kicker;

    const title = document.getElementById("hero-title");
    if (title) {
      title.innerHTML = `${escapeHtml(profile.name)}<span class="hero-degree">${escapeHtml(
        profile.degree
      )}</span>`;
    }

    const affiliation = document.getElementById("hero-affiliation");
    if (affiliation) {
      affiliation.innerHTML = `${escapeHtml(profile.role)}, <a href="${escapeHtml(
        profile.affiliationUrl
      )}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.affiliation)}</a>`;
    }

    const summary = document.getElementById("hero-summary");
    if (summary) summary.textContent = profile.summary;

    const emailCta = document.getElementById("hero-email-cta");
    if (emailCta && profile.email) {
      emailCta.href = `mailto:${profile.email}`;
    }

    const profileBar = document.getElementById("hero-profile-links");
    if (profileBar) {
      const barItems = [
        { key: "scholar", label: "Google Scholar", href: profile.links.scholar },
        { key: "researchgate", label: "ResearchGate", href: profile.links.researchgate },
        { key: "github", label: "GitHub", href: profile.links.github },
        { key: "linkedin", label: "LinkedIn", href: profile.links.linkedin },
        { key: "ucsf", label: "UCSF Profile", href: profile.links.ucsf }
      ].filter((item) => item.href);

      profileBar.innerHTML = barItems
        .map(
          (item) => `
          <a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" class="profile-link-item">
            ${ICONS[item.key]}
            <span>${escapeHtml(item.label)}</span>
          </a>`
        )
        .join("");
    }

    renderHeroVisual(profile);
  }

  function renderHeroVisual(profile) {
    const container = document.getElementById("hero-visual");
    if (!container) return;

    if (profile.photo) {
      container.innerHTML = `
        <figure class="portrait-frame">
          <img src="${escapeHtml(profile.photo)}" alt="${escapeHtml(
        profile.photoAlt || profile.name
      )}" class="portrait-img" />
          ${
            profile.photoCaption
              ? `<figcaption class="portrait-caption">${escapeHtml(profile.photoCaption)}</figcaption>`
              : ""
          }
        </figure>
      `;
      return;
    }

    const nodeDetails = {
      patient: {
        title: "Patient & Population Profile",
        desc: "Observable clinical history, biomarkers, and demographic covariates captured at the point of care."
      },
      risk: {
        title: "Bayesian / Risk Prediction Model",
        desc: "Estimates calibrated disease or resistance probabilities while explicitly propagating training uncertainty."
      },
      uncertainty: {
        title: "Clinical & Parameter Evidence",
        desc: "Expert-elicited causal structure (medical idioms), treatment efficacy, toxicity, and cost parameters."
      },
      decision: {
        title: "Personalized Treatment Decision",
        desc: "Influence-diagram decision node selecting the regimen that maximizes expected clinical and economic value."
      },
      outcome: {
        title: "Health & Cost Outcomes (NMB)",
        desc: "Evaluates downstream patient utility and resource trade-offs via Net Monetary Benefit and population impact."
      }
    };

    container.innerHTML = `
      <div class="editorial-plate" role="region" aria-label="Interactive research framework diagram">
        <div class="plate-header">
          <span class="plate-label">Fig. 1 · Decision Framework</span>
          <span class="plate-hint">Click or hover a node</span>
        </div>

        <svg class="dag-svg" viewBox="0 0 420 245" role="img" aria-label="Influence diagram connecting Patient Profile, Risk Model, Clinical Evidence, Treatment Decision, and Health and Cost Outcomes">
          <defs>
            <marker id="dag-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(29, 35, 32, 0.45)"></path>
            </marker>
            <marker id="dag-arrow-active" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1a5b59"></path>
            </marker>
          </defs>

          <!-- Directed Causal & Information Edges -->
          <path class="dag-edge" data-from="patient" data-to="risk" d="M 118 68 C 145 68, 152 68, 174 68" marker-end="url(#dag-arrow)" />
          <path class="dag-edge" data-from="patient" data-to="outcome" d="M 108 86 C 172 130, 250 134, 316 174" marker-end="url(#dag-arrow)" />
          <path class="dag-edge" data-from="risk" data-to="decision" d="M 278 68 C 296 68, 302 68, 316 68" marker-end="url(#dag-arrow)" />
          <path class="dag-edge" data-from="uncertainty" data-to="risk" d="M 176 158 C 192 138, 204 118, 214 98" marker-end="url(#dag-arrow)" />
          <path class="dag-edge" data-from="uncertainty" data-to="outcome" d="M 206 184 L 304 184" marker-end="url(#dag-arrow)" />
          <path class="dag-edge" data-from="decision" data-to="outcome" d="M 358 98 L 358 148" marker-end="url(#dag-arrow)" />

          <!-- Node: Patient Profile (Chance Oval) -->
          <g class="dag-node" data-node="patient" data-kind="chance" tabindex="0" role="button" aria-label="Patient and Population Profile">
            <ellipse class="dag-node-shape" cx="68" cy="68" rx="52" ry="30"></ellipse>
            <text class="dag-node-label" x="68" y="65" text-anchor="middle">Patient</text>
            <text class="dag-node-sub" x="68" y="79" text-anchor="middle">covariates</text>
          </g>

          <!-- Node: Risk Prediction / BN (Chance Oval) -->
          <g class="dag-node" data-node="risk" data-kind="chance" tabindex="0" role="button" aria-label="Bayesian and Risk Prediction Model">
            <ellipse class="dag-node-shape" cx="226" cy="68" rx="52" ry="30"></ellipse>
            <text class="dag-node-label" x="226" y="65" text-anchor="middle">Risk Model</text>
            <text class="dag-node-sub" x="226" y="79" text-anchor="middle">P(disease | x)</text>
          </g>

          <!-- Node: Decision (Influence Diagram Square) -->
          <g class="dag-node" data-node="decision" data-kind="decision" tabindex="0" role="button" aria-label="Personalized Treatment Decision">
            <rect class="dag-node-shape" x="318" y="40" width="80" height="56" rx="4"></rect>
            <text class="dag-node-label" x="358" y="65" text-anchor="middle">Decision</text>
            <text class="dag-node-sub" x="358" y="79" text-anchor="middle">regimen a*</text>
          </g>

          <!-- Node: Clinical Evidence & Uncertainty (Chance Oval) -->
          <g class="dag-node" data-node="uncertainty" data-kind="chance" tabindex="0" role="button" aria-label="Clinical and Parameter Evidence">
            <ellipse class="dag-node-shape" cx="152" cy="184" rx="54" ry="28"></ellipse>
            <text class="dag-node-label" x="152" y="181" text-anchor="middle">Evidence</text>
            <text class="dag-node-sub" x="152" y="195" text-anchor="middle">idioms &amp; priors</text>
          </g>

          <!-- Node: Utility / NMB (Influence Diagram Diamond) -->
          <g class="dag-node" data-node="outcome" data-kind="utility" tabindex="0" role="button" aria-label="Health and Cost Outcomes">
            <polygon class="dag-node-shape" points="358,150 408,184 358,218 308,184"></polygon>
            <text class="dag-node-label" x="358" y="181" text-anchor="middle">Value</text>
            <text class="dag-node-sub" x="358" y="195" text-anchor="middle">E[NMB]</text>
          </g>
        </svg>

        <div class="plate-caption" id="dag-caption">
          <strong>Influence Diagram:</strong> Linking probabilistic risk models with clinical decisions to maximize population health and economic value.
        </div>
      </div>
    `;

    const nodes = container.querySelectorAll(".dag-node");
    const edges = container.querySelectorAll(".dag-edge");
    const caption = container.querySelector("#dag-caption");

    function activateNode(nodeId) {
      nodes.forEach((n) => {
        const id = n.getAttribute("data-node");
        const isConnected =
          id === nodeId ||
          Array.from(edges).some(
            (e) =>
              (e.getAttribute("data-from") === nodeId && e.getAttribute("data-to") === id) ||
              (e.getAttribute("data-to") === nodeId && e.getAttribute("data-from") === id)
          );
        n.classList.toggle("is-active", id === nodeId);
        n.classList.toggle("is-dimmed", !isConnected);
      });

      edges.forEach((e) => {
        const connected =
          e.getAttribute("data-from") === nodeId || e.getAttribute("data-to") === nodeId;
        e.classList.toggle("is-highlighted", connected);
        e.classList.toggle("is-dimmed", !connected);
        e.setAttribute("marker-end", connected ? "url(#dag-arrow-active)" : "url(#dag-arrow)");
      });

      const info = nodeDetails[nodeId];
      if (info && caption) {
        caption.innerHTML = `<strong>${escapeHtml(info.title)}:</strong> ${escapeHtml(info.desc)}`;
      }
    }

    function resetDiagram() {
      nodes.forEach((n) => n.classList.remove("is-active", "is-dimmed"));
      edges.forEach((e) => {
        e.classList.remove("is-highlighted", "is-dimmed");
        e.setAttribute("marker-end", "url(#dag-arrow)");
      });
      if (caption) {
        caption.innerHTML =
          "<strong>Influence Diagram:</strong> Linking probabilistic risk models with clinical decisions to maximize population health and economic value.";
      }
    }

    let pinnedNode = null;
    nodes.forEach((node) => {
      const id = node.getAttribute("data-node");
      node.addEventListener("mouseenter", () => {
        if (!pinnedNode) activateNode(id);
      });
      node.addEventListener("mouseleave", () => {
        if (!pinnedNode) resetDiagram();
      });
      node.addEventListener("click", () => {
        if (pinnedNode === id) {
          pinnedNode = null;
          resetDiagram();
        } else {
          pinnedNode = id;
          activateNode(id);
        }
      });
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          node.click();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. About Section
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const bioEl = document.getElementById("about-paragraphs");
    if (bioEl) {
      bioEl.innerHTML = data.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    const pillarsEl = document.getElementById("research-pillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = data.about.pillars
        .map(
          (pillar) => `
          <div class="pillar-item">
            <span class="pillar-num">${escapeHtml(pillar.num)}</span>
            <div>
              <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
              <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
            </div>
          </div>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     3. Publications (Filter, Search, Abstract Drawer, Copy Citation)
     ------------------------------------------------------------------------ */
  let activeTopic = "All";
  let searchQuery = "";

  function initPublications() {
    const filterContainer = document.getElementById("pub-filters");
    const searchInput = document.getElementById("pub-search");

    const topicSet = new Set(["All"]);
    data.publications.forEach((pub) => {
      (pub.topics || []).forEach((t) => topicSet.add(t));
    });

    if (filterContainer) {
      filterContainer.innerHTML = Array.from(topicSet)
        .map(
          (topic) => `
          <button
            type="button"
            class="filter-btn ${topic === activeTopic ? "is-active" : ""}"
            data-topic="${escapeHtml(topic)}"
            aria-pressed="${topic === activeTopic ? "true" : "false"}"
          >${escapeHtml(topic)}</button>`
        )
        .join("");

      filterContainer.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        activeTopic = btn.getAttribute("data-topic") || "All";
        filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
        renderPublicationsList();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value.trim().toLowerCase();
        renderPublicationsList();
      });
    }

    renderPublicationsList();
    renderTheses();
  }

  function renderPublicationsList() {
    const listEl = document.getElementById("pub-list");
    const countEl = document.getElementById("pub-count");
    if (!listEl) return;

    const filtered = data.publications.filter((pub) => {
      const matchesTopic = activeTopic === "All" || (pub.topics || []).includes(activeTopic);
      if (!matchesTopic) return false;
      if (!searchQuery) return true;
      const haystack = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year} ${(pub.topics || []).join(
        " "
      )}`.toLowerCase();
      return haystack.includes(searchQuery);
    });

    if (countEl) {
      const total = data.publications.length;
      countEl.textContent =
        filtered.length === total
          ? `Showing all ${total} selected publications`
          : `Showing ${filtered.length} of ${total} publications`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<li class="pub-empty">No publications match the current filter or search term.</li>';
      return;
    }

    listEl.innerHTML = filtered
      .map((pub, index) => {
        const absId = `pub-abstract-${index}`;
        const titleHtml = pub.paperUrl
          ? `<a href="${escapeHtml(pub.paperUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
              pub.title
            )}</a>`
          : escapeHtml(pub.title);

        return `
          <li class="pub-item">
            <div class="pub-year-col">
              <span class="pub-year">${escapeHtml(pub.year)}</span>
              <span class="pub-type">${escapeHtml(pub.type)}</span>
            </div>
            <div>
              <h3 class="pub-title">${titleHtml}</h3>
              <p class="pub-authors">${highlightAuthor(pub.authors)}</p>
              <p class="pub-venue">${escapeHtml(pub.venue)}</p>
              <div class="pub-actions">
                ${
                  pub.paperUrl
                    ? `<a class="pub-action-link" href="${escapeHtml(
                        pub.paperUrl
                      )}" target="_blank" rel="noopener noreferrer">Paper &#8599;</a>`
                    : ""
                }
                ${
                  pub.codeUrl
                    ? `<a class="pub-action-link" href="${escapeHtml(
                        pub.codeUrl
                      )}" target="_blank" rel="noopener noreferrer">Code &#8599;</a>`
                    : ""
                }
                ${
                  pub.abstract
                    ? `<button type="button" class="pub-action-btn" data-toggle-abstract="${absId}" aria-expanded="false" aria-controls="${absId}">Abstract</button>`
                    : ""
                }
                ${
                  pub.citation
                    ? `<button type="button" class="pub-action-btn" data-copy-citation="${escapeHtml(
                        pub.citation
                      )}">Cite</button>`
                    : ""
                }
              </div>
              ${
                pub.abstract
                  ? `<div class="pub-abstract" id="${absId}" hidden>${escapeHtml(pub.abstract)}</div>`
                  : ""
              }
            </div>
          </li>
        `;
      })
      .join("");
  }

  function bindPublicationActions() {
    const listEl = document.getElementById("pub-list");
    if (!listEl) return;

    listEl.addEventListener("click", (event) => {
      const absBtn = event.target.closest("[data-toggle-abstract]");
      if (absBtn) {
        const targetId = absBtn.getAttribute("data-toggle-abstract");
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        absBtn.classList.toggle("is-open", willOpen);
        absBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        return;
      }

      const citeBtn = event.target.closest("[data-copy-citation]");
      if (citeBtn) {
        const citation = citeBtn.getAttribute("data-copy-citation");
        if (!citation) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(citation)
            .then(() => showToast("Citation copied to clipboard"))
            .catch(() => fallbackCopy(citation));
        } else {
          fallbackCopy(citation);
        }
      }
    });
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast("Citation copied to clipboard");
    } catch (_) {
      showToast("Unable to copy automatically");
    }
    document.body.removeChild(area);
  }

  function renderTheses() {
    const thesesEl = document.getElementById("theses-list");
    if (!thesesEl) return;

    thesesEl.innerHTML = data.theses
      .map(
        (thesis) => `
        <li class="thesis-item">
          <div class="pub-year-col">
            <span class="pub-year">${escapeHtml(thesis.year)}</span>
            <span class="pub-type">${escapeHtml(thesis.degree)}</span>
          </div>
          <div>
            <h4 class="pub-title">${escapeHtml(thesis.title)}</h4>
            <p class="pub-venue" style="margin-bottom:0">${escapeHtml(thesis.institution)}</p>
          </div>
        </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Projects & Teaching
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = data.projects
      .map(
        (proj) => `
        <article class="project-card">
          <div>
            <div class="project-meta">
              <span class="project-category">${escapeHtml(proj.category)}</span>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
          </div>
          <div class="project-footer">
            <div class="tag-row">
              ${(proj.tags || [])
                .map((tag) => `<span class="method-tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
            ${
              proj.links && proj.links.length
                ? `<div class="project-links">
                    ${proj.links
                      .map(
                        (link) =>
                          `<a href="${escapeHtml(
                            link.url
                          )}" target="_blank" rel="noopener noreferrer" class="text-link">${escapeHtml(
                            link.label
                          )} <span aria-hidden="true">&#8599;</span></a>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </article>`
      )
      .join("");
  }

  function renderTeaching() {
    const list = document.getElementById("teaching-list");
    if (!list) return;

    list.innerHTML = data.teaching
      .map(
        (item) => `
        <article class="teaching-card">
          <div class="teaching-header">
            <h3 class="teaching-role">${escapeHtml(item.role)}</h3>
            <span class="teaching-period">${escapeHtml(item.period)}</span>
          </div>
          <p class="teaching-institution">${escapeHtml(item.institution)} · ${escapeHtml(
          item.location
        )}</p>
          <p class="teaching-desc">${escapeHtml(item.description)}</p>
          <div class="tag-row">
            ${(item.topics || [])
              .map((topic) => `<span class="method-tag">${escapeHtml(topic)}</span>`)
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     5. Curriculum Vitae & Footer
     ------------------------------------------------------------------------ */
  function renderCV() {
    const expEl = document.getElementById("cv-experience");
    if (expEl) {
      expEl.innerHTML = data.cv.experience
        .map(
          (item) => `
          <li class="timeline-item">
            <div class="timeline-dates">${escapeHtml(item.period)}</div>
            <div>
              <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
              <p class="timeline-org">${escapeHtml(item.organization)} <span>· ${escapeHtml(
            item.location
          )}</span></p>
              <p class="timeline-detail">${escapeHtml(item.detail)}</p>
            </div>
          </li>`
        )
        .join("");
    }

    const eduEl = document.getElementById("cv-education");
    if (eduEl) {
      eduEl.innerHTML = data.cv.education
        .map(
          (item) => `
          <li class="timeline-item">
            <div class="timeline-dates">${escapeHtml(item.period)}</div>
            <div>
              <h4 class="timeline-role">${escapeHtml(item.degree)}</h4>
              <p class="timeline-org">${escapeHtml(item.institution)} <span>· ${escapeHtml(
            item.location
          )}</span></p>
              <p class="timeline-detail">${escapeHtml(item.detail)}</p>
            </div>
          </li>`
        )
        .join("");
    }

    const skillsEl = document.getElementById("cv-skills");
    if (skillsEl) {
      skillsEl.innerHTML = data.cv.skills
        .map(
          (group) => `
          <div class="skill-group">
            <h4 class="skill-group-title">${escapeHtml(group.group)}</h4>
            <ul class="skill-items">
              ${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("");
    }

    const printBtn = document.getElementById("print-cv-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  function renderFooter() {
    const { profile } = data;
    const nameEl = document.getElementById("footer-name");
    if (nameEl) nameEl.textContent = `${profile.name}, ${profile.degree}`;

    const addrEl = document.getElementById("footer-address");
    if (addrEl) {
      addrEl.innerHTML = `${escapeHtml(profile.affiliation)}<br />${escapeHtml(
        profile.office
      )} · <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`;
    }

    const linksEl = document.getElementById("footer-links");
    if (linksEl) {
      const footerItems = [
        { label: "Google Scholar", href: profile.links.scholar },
        { label: "ResearchGate", href: profile.links.researchgate },
        { label: "GitHub", href: profile.links.github },
        { label: "LinkedIn", href: profile.links.linkedin },
        { label: "UCSF", href: profile.links.ucsf }
      ].filter((l) => l.href);

      linksEl.innerHTML = footerItems
        .map(
          (l) =>
            `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
              l.label
            )}</a>`
        )
        .join("");
    }

    const copyEl = document.getElementById("footer-copyright");
    if (copyEl) {
      copyEl.textContent = `© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`;
    }
  }

  /* ------------------------------------------------------------------------
     6. Navigation: Scroll Spy & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          toggleBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute("data-section")))
      .filter(Boolean);

    if (sections.length) {
      let ticking = false;
      const updateActiveNav = () => {
        ticking = false;
        const offset = 150;
        let currentId = "";
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= offset) {
            currentId = section.id;
          }
        }
        if (window.scrollY < 120) currentId = "";
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("data-section") === currentId);
        });
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateActiveNav);
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      updateActiveNav();
    }
  }

  /* Initialize */
  renderHeaderAndHero();
  renderAbout();
  initPublications();
  bindPublicationActions();
  renderProjects();
  renderTeaching();
  renderCV();
  renderFooter();
  initNavigation();
})();
