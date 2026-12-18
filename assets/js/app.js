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

    const emailCta = document.getElementById("hero-email-cta");
    if (emailCta && profile.email) {
      emailCta.href = `mailto:${profile.email}`;
    }

    const photoSlot = document.getElementById("hero-photo-slot");
    if (photoSlot) {
      photoSlot.innerHTML = profile.photo
        ? `
          <figure class="hero-portrait">
            <img
              src="${escapeHtml(profile.photo)}"
              alt="${escapeHtml(profile.photoAlt || profile.name)}"
              class="hero-portrait-img"
            />
          </figure>`
        : "";
    }
  }

  /* ------------------------------------------------------------------------
     2. About Section
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const container = document.getElementById("about-content");
    if (!container) return;

    const { about } = data;
    container.innerHTML = (about.paragraphs || [])
      .map((p, idx) => `<p${idx === 0 ? ' class="bio-lead"' : ""}>${escapeHtml(p)}</p>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Publications (List, Abstract Drawer, Copy Citation, Project Modal)
     ------------------------------------------------------------------------ */
  function renderPublicationItem(pub, absId) {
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
  }

  function initPublications() {
    renderPublicationsList();
  }

  function renderPublicationsList() {
    const listEl = document.getElementById("pub-list");
    if (!listEl) return;

    listEl.innerHTML = data.publications
      .map((pub, index) => renderPublicationItem(pub, `pub-abstract-${index}`))
      .join("");
  }

  function bindPublicationList(listEl) {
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

  function bindPublicationActions() {
    bindPublicationList(document.getElementById("pub-list"));
    bindPublicationList(document.getElementById("pub-modal-list"));
  }

  let modalTriggerEl = null;

  function openPublicationsModal(proj, triggerBtn) {
    const modal = document.getElementById("pub-modal");
    const titleEl = document.getElementById("pub-modal-title");
    const listEl = document.getElementById("pub-modal-list");
    const closeBtn = document.getElementById("pub-modal-close");
    if (!modal || !titleEl || !listEl) return;

    const pubById = new Map(data.publications.map((pub) => [pub.id, pub]));
    const relatedPubs = (proj.relatedPublications || [])
      .map((id) => pubById.get(id))
      .filter(Boolean);

    if (!relatedPubs.length) return;

    titleEl.textContent = proj.title;
    listEl.innerHTML = relatedPubs
      .map((pub, idx) => renderPublicationItem(pub, `modal-pub-abstract-${idx}`))
      .join("");

    const bodyEl = modal.querySelector(".pub-modal-body");
    if (bodyEl) bodyEl.scrollTop = 0;

    modalTriggerEl = triggerBtn || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  }

  function closePublicationsModal(restoreFocus = true) {
    const modal = document.getElementById("pub-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (restoreFocus && modalTriggerEl && typeof modalTriggerEl.focus === "function") {
      modalTriggerEl.focus();
    }
    modalTriggerEl = null;
  }

  function initPublicationsModal() {
    const modal = document.getElementById("pub-modal");
    const closeBtn = document.getElementById("pub-modal-close");
    const allLink = document.getElementById("pub-modal-all-link");
    if (!modal) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closePublicationsModal(true));
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closePublicationsModal(true);
      }
    });

    if (allLink) {
      allLink.addEventListener("click", () => closePublicationsModal(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closePublicationsModal(true);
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

  /* ------------------------------------------------------------------------
     4. Projects & Teaching
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const validPubIds = new Set(data.publications.map((pub) => pub.id));

    grid.innerHTML = data.projects
      .map((proj, index) => {
        const absId = `proj-abstract-${index}`;
        const hasAbstract = proj.abstractSections && proj.abstractSections.length > 0;
        const hasLinks = proj.links && proj.links.length > 0;
        const relatedIds = (proj.relatedPublications || []).filter((id) => validPubIds.has(id));
        const hasRelated = relatedIds.length > 0;

        return `
        <article class="project-card${proj.featured ? " project-card-featured" : ""}">
          <div>
            <div class="project-meta">
              <span class="project-category">${escapeHtml(proj.category)}</span>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
            ${
              hasAbstract
                ? `<div class="project-abstract" id="${absId}" hidden>
                    ${proj.abstractSections
                      .map(
                        (sec) =>
                          `<p><strong>${escapeHtml(sec.label)}:</strong> ${escapeHtml(sec.text)}</p>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
          <div class="project-footer">
            <div class="tag-row">
              ${(proj.tags || [])
                .map((tag) => `<span class="method-tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
            ${
              hasLinks || hasAbstract || hasRelated
                ? `<div class="project-links">
                    ${
                      hasAbstract
                        ? `<button type="button" class="pub-action-btn" data-toggle-proj-abstract="${absId}" aria-expanded="false" aria-controls="${absId}">Read full abstract</button>`
                        : ""
                    }
                    ${
                      hasRelated
                        ? `<button type="button" class="pub-action-btn" data-open-related-pubs="${index}" aria-haspopup="dialog">Related Publications (${relatedIds.length})</button>`
                        : ""
                    }
                    ${(proj.links || [])
                      .map((link) => {
                        const isInternal = (link.url || "").startsWith("#");
                        return `<a href="${escapeHtml(link.url)}"${
                          isInternal ? "" : ' target="_blank" rel="noopener noreferrer"'
                        } class="text-link">${escapeHtml(
                          link.label
                        )} <span aria-hidden="true">${isInternal ? "&rarr;" : "&#8599;"}</span></a>`;
                      })
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");

    grid.addEventListener("click", (event) => {
      const relatedBtn = event.target.closest("[data-open-related-pubs]");
      if (relatedBtn) {
        const projIndex = Number(relatedBtn.getAttribute("data-open-related-pubs"));
        const proj = data.projects[projIndex];
        if (proj) openPublicationsModal(proj, relatedBtn);
        return;
      }

      const btn = event.target.closest("[data-toggle-proj-abstract]");
      if (!btn) return;
      const targetId = btn.getAttribute("data-toggle-proj-abstract");
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      btn.textContent = willOpen ? "Hide abstract" : "Read full abstract";
    });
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

    const downloadBtn = document.getElementById("download-cv-btn");
    if (downloadBtn && data.profile.cvPdf) {
      downloadBtn.href = data.profile.cvPdf;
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
  initPublicationsModal();
  renderProjects();
  renderTeaching();
  renderCV();
  renderFooter();
  initNavigation();
})();
