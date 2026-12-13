(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;

  const navigationItems = [
    ["home", "Home", "index.html", "house", "Jonathan Layo | IT Student & Aspiring Web Developer"],
    ["about", "About Me", "about.html", "user-round", "About Me | Jonathan Layo"],
    ["skills", "Technical Skills", "skills.html", "code-2", "Technical Skills | Jonathan Layo"],
    ["projects", "Projects", "projects.html", "folder-code", "Projects | Jonathan Layo"],
    ["education", "Education", "education.html", "graduation-cap", "Education | Jonathan Layo"],
    ["certificates", "Certificates", "certificates.html", "badge-check", "Certificates | Jonathan Layo"],
    ["experience", "Experience", "experience.html", "briefcase-business", "Experience | Jonathan Layo"],
    ["contact", "Contact", "contact.html", "mail", "Contact | Jonathan Layo"]
  ];

  function renderShell() {
    const root = document.querySelector("[data-page-shell]");

    if (!root) {
      return;
    }

    root.innerHTML = `
      <a class="skip-link" href="#page-content">Skip to main content</a>
      <aside class="sidebar" aria-label="Main navigation">
        <div class="sidebar-top">
          <a class="brand" href="index.html" aria-label="Jonathan Layo home">
            <span class="brand-mark">${data.personal.initials}</span>
            <span class="brand-name">${data.personal.name}</span>
          </a>
          <button
            class="icon-button collapse-button"
            data-sidebar-collapse
            aria-label="Collapse sidebar"
          >
            <i data-lucide="panel-left-close"></i>
          </button>
        </div>

        <a class="sidebar-profile" href="about.html">
          <img
            src="${data.personal.profileImage}"
            alt="${data.personal.name}"
            onerror="this.src='assets/images/profile/profile-placeholder.svg'"
          >
          <div>
            <strong>${data.personal.name}</strong>
            <span>${data.personal.title}</span>
          </div>
        </a>

        <nav class="nav-menu">
          ${navigationItems.map(([key, label, file, icon]) => `
            <a
              class="nav-link"
              data-page="${key}"
              href="${file}"
              title="${label}"
            >
              <i data-lucide="${icon}"></i>
              <span>${label}</span>
            </a>
          `).join("")}
        </nav>

        <div class="sidebar-bottom">
          <button class="theme-button" data-theme-toggle aria-label="Toggle theme">
            <i data-lucide="moon" data-theme-icon></i>
            <span>Theme</span>
          </button>

          <div class="sidebar-social">
            ${socialLink("facebook", data.social.facebook, "Facebook")}
            ${socialLink("github", data.social.github, "GitHub")}
            ${socialLink("linkedin", data.social.linkedin, "LinkedIn")}
          </div>

          <small>© ${new Date().getFullYear()} ${data.personal.name}</small>
        </div>
      </aside>

      <div class="nav-backdrop"></div>

      <main class="main-shell">
        <header class="mobile-header">
          <button
            class="icon-button"
            data-mobile-menu
            aria-expanded="false"
            aria-label="Open navigation"
          >
            <i data-lucide="menu"></i>
          </button>
          <a class="mobile-brand" href="index.html">${data.personal.initials}</a>
          <button class="icon-button" data-theme-toggle aria-label="Toggle theme">
            <i data-lucide="moon" data-theme-icon></i>
          </button>
        </header>
        <div id="page-content" tabindex="-1"></div>
        <footer class="site-footer">
          <p>Designed and built by ${data.personal.name}.</p>
          <a href="mailto:${data.personal.email}">Let's work together</a>
        </footer>
      </main>

      <button class="back-to-top icon-button" aria-label="Back to top">
        <i data-lucide="arrow-up"></i>
      </button>
    `;
  }

  function socialLink(icon, url, label) {
    if (!url) {
      return "";
    }

    // Embed the Lucide Facebook icon so the link stays recognizable without the CDN.
    const graphic = icon === "facebook"
      ? `<svg class="lucide lucide-facebook" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true" focusable="false">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>`
      : `<i data-lucide="${icon}" aria-hidden="true"></i>`;
    const description = `Open ${label} profile`;

    return `
      <a href="${url}" target="_blank" rel="noopener"
        aria-label="${description} (opens in a new tab)" data-tooltip="${description}">
        ${graphic}
        <span class="social-link-label" aria-hidden="true">${label}</span>
      </a>
    `;
  }

  function pageHeader(kicker, title, description) {
    return `
      <section class="page-heading reveal">
        <div>
          <span class="eyebrow">${kicker}</span>
          <h1>${title}</h1>
        </div>
        ${description ? `<p>${description}</p>` : ""}
      </section>
    `;
  }

  function emptyState(message, icon) {
    return `
      <div class="empty-state">
        <i data-lucide="${icon}"></i>
        <p>${message}</p>
      </div>
    `;
  }

  function detailCard(title, icon, items) {
    return `
      <article class="panel detail-card reveal">
        <div class="detail-title">
          <i data-lucide="${icon}"></i>
          <h2>${title}</h2>
        </div>
        <ul>
          ${items.map((item) => `
            <li>
              <i data-lucide="check"></i>
              ${item}
            </li>
          `).join("")}
        </ul>
      </article>
    `;
  }

  function renderHome(container) {
    container.innerHTML = `
      <section class="hero">
        <div class="hero-copy reveal">
          <span class="eyebrow">Hello, I'm Jonathan</span>
          <h1>Building useful digital experiences, <span>one project at a time.</span></h1>
          <p class="hero-title">${data.personal.title}</p>
          <p>${data.introduction}</p>

          <div class="availability-note">
            <span aria-hidden="true"></span>
            ${data.personal.availability}
          </div>

          <div class="hero-actions">
            <a class="button primary" href="projects.html">
              <i data-lucide="folder-code"></i>
              View Projects
            </a>
            ${data.personal.resumeFile ? `
              <button class="button secondary" data-resume>
                <i data-lucide="download"></i>
                <span>View Resume</span>
              </button>
            ` : ""}
            <a class="button ghost" href="contact.html">
              <i data-lucide="mail"></i>
              Contact Me
            </a>
          </div>
        </div>

        <div class="hero-visual reveal">
          <div class="portrait-frame">
            <img src="${data.personal.profileImage}" alt="${data.personal.name}">
            <div class="portrait-status">
              <span></span>
              ${data.personal.tagline}
            </div>
          </div>
        </div>
      </section>

      <section class="credibility-strip reveal" aria-label="Portfolio highlights">
        <div><strong>${data.certificates.length}</strong><span>Certificates earned</span></div>
        <div><strong>${data.skills.length}</strong><span>Technical focus areas</span></div>
        <div><strong>3rd</strong><span>Year BSIT student</span></div>
      </section>

      <section class="home-section reveal">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Core knowledge</span>
            <h2>Featured Technical Skills</h2>
          </div>
          <a href="skills.html">
            Explore skills
          </a>
        </div>

        <div class="featured-skills">
          ${data.skills.slice(0, 4).map((skillGroup) => `
            <article class="mini-card">
              <i data-lucide="${skillGroup.icon}"></i>
              <div>
                <h3>${skillGroup.category}</h3>
                <p>${skillGroup.items.slice(0, 3).map((skill) => skill.name).join(" · ")}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="home-section reveal">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Selected work</span>
            <h2>Featured Projects</h2>
          </div>
          <a href="projects.html">
            Explore projects
          </a>
        </div>
        ${data.projects.length
          ? projectGrid(data.projects.slice(0, 3))
          : emptyState(
              "Projects will be added soon as I continue building and improving my technical skills.",
              "folder-code"
            )}
      </section>

      <section class="philosophy-card reveal">
        <i data-lucide="sparkles"></i>
        <div>
          <span class="eyebrow">Personal Philosophy</span>
          <h2>"${data.personal.tagline}."</h2>
          <p>${data.philosophy}</p>
        </div>
      </section>
    `;
  }

  function renderAbout(container) {
    container.innerHTML = `
      ${pageHeader(
        "Get to know me",
        "About Me",
        "A student mindset built around curiosity, responsibility, and continuous growth."
      )}

      <section class="about-grid reveal">
        <article class="panel profile-summary">
          <span class="eyebrow">My Story</span>
          <h2>Learning, developing, and improving</h2>
          ${data.about.introduction
            .split("\n\n")
            .map((paragraph) => `<p>${paragraph}</p>`)
            .join("")}
        </article>

        <aside class="panel objective-card">
          <i data-lucide="target"></i>
          <span class="eyebrow">Career Objective</span>
          <p>${data.about.objective}</p>
          <div class="motto">"${data.about.motto}"</div>
        </aside>
      </section>

      <section class="detail-grid">
        ${detailCard("Interest and Hobbies", "sparkles", data.about.interests)}
        ${detailCard("Personal Strengths", "trophy", data.about.strengths)}
        ${detailCard("Personal Values", "heart-handshake", data.about.values)}
      </section>
    `;
  }

  function renderSkills(container) {
    container.innerHTML = `
      ${pageHeader(
        "Capabilities",
        "Technical Skills",
        "Tools and technologies I am learning and applying."
      )}

      <section class="skills-list">
        ${data.skills.map((group) => `
          <article class="skill-group reveal">
            <div class="skill-group-title">
              <i data-lucide="${group.icon}"></i>
              <h2>${group.category}</h2>
            </div>

            <div class="skill-grid">
              ${group.items.map((skill) => `
                <div class="skill-card">
                  <i data-lucide="${skill.icon}"></i>
                  <div>
                    <h3>${skill.name}</h3>
                    <p>${skill.description}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </article>
        `).join("")}
      </section>
    `;
  }

  function projectGrid(projects) {
    return `
      <div class="project-grid">
        ${projects.map((project) => `
          <article class="project-card">
            ${project.thumbnail ? `
              <div class="project-thumb">
                <img class="project-thumbnail" src="${project.thumbnail}" alt="${project.thumbnailAlt || ""}" loading="lazy" decoding="async">
              </div>
            ` : `
              <div class="project-thumb project-visual">
                <div class="project-window" aria-hidden="true">
                  <span></span><span></span><span></span>
                  <i data-lucide="${project.icon || "folder-code"}"></i>
                </div>
              </div>
            `}
            <div class="project-card-body">
              <span class="card-category">${project.category}</span>
              <h3>${project.title}</h3>
              <p>${project.description}</p>
              ${project.technologies?.length ? `
                <div class="technology-list">
                  ${project.technologies.slice(0, 3).map((technology) => `<span>${technology}</span>`).join("")}
                </div>
              ` : ""}
              <button class="text-button" type="button" data-view-project="${data.projects.indexOf(project)}">
                ${project.gallery?.length ? "View Designs" : "View Project"}
              </button>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function reportMedia(file, title, headingId) {
    return `
      <div class="report-media">
        <button class="report-play" type="button" data-report-src="${file}.mp4"
          data-report-heading="${headingId}" aria-label="Play ${title}">
          <img src="${file}.webp" alt="" loading="lazy" decoding="async">
          <span aria-hidden="true">Play video</span>
        </button>
      </div>
    `;
  }

  function chapterReports() {
    const directory = "CCNA%20Chapter%20Reports";

    return `
      <section class="networking-reports" id="ccna-chapter-reports" aria-labelledby="ccna-chapter-heading">
        <header class="networking-reports-header">
          <span class="eyebrow">Academic learning materials</span>
          <h2 id="ccna-chapter-heading">CCNA 2 &ndash; Chapter Reports</h2>
          <p>Video reports covering the Routing Protocols and Concepts course from CCNA Exploration.</p>
        </header>
        <div class="project-grid report-grid">
          ${data.chapterReports.map(({ number, title, file, description, additionalVideo }) => {
            const heading = `Chapter ${number}: ${title}`;
            const headingId = `ccna-chapter-${number}`;
            return `
              <article class="project-card report-card">
                ${reportMedia(`${directory}/${file}`, heading, headingId)}
                <div class="project-card-body">
                  <h3 id="${headingId}">${heading}</h3>
                  <p>${description}</p>
                  ${additionalVideo ? `
                    <details class="report-additional">
                      <summary id="${headingId}-additional">${additionalVideo.title}</summary>
                      ${reportMedia(`${directory}/${additionalVideo.file}`, additionalVideo.title, `${headingId}-additional`)}
                    </details>
                  ` : ""}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function networkingReports() {
    // Keep this path encoded exactly once. Vercel's Linux filesystem is
    // case-sensitive, so this must match "CCNA Single slide report" exactly.
    const directory = "CCNA%20Single%20slide%20report";

    return `
      <section class="networking-reports" id="ccna-reports" aria-labelledby="ccna-heading">
        <header class="networking-reports-header">
          <span class="eyebrow">Academic learning materials</span>
          <h2 id="ccna-heading">CCNA 2 &ndash; Single Slide Report</h2>
          <p>A collection of single-slide video reports covering CCNA 2 networking concepts. These learning materials are designed to explain networking topics in a simple, clear, and accessible way while demonstrating my understanding of computer networking.</p>
        </header>
        ${data.networkingReports.map(({ topic, videos }, index) => `
          <section class="report-group" aria-labelledby="report-group-${index}">
            <h3 id="report-group-${index}">${topic}</h3>
            <div class="project-grid report-grid">
              ${videos.map(([id, title]) => {
                const file = `${directory}/document_607807245554759${id}`;
                return `
                  <article class="project-card report-card">
                    ${reportMedia(file, title, `report-${id}`)}
                    <div class="project-card-body">
                      <h4 id="report-${id}">${title}</h4>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </section>
        `).join("")}
      </section>
    `;
  }

  function bindNetworkingReports(section) {
    let activeVideo;

    section.querySelectorAll(".report-additional").forEach((details) => {
      details.addEventListener("toggle", () => {
        if (!details.open && activeVideo && details.contains(activeVideo)) {
          activeVideo.pause();
        }
      });
    });

    section.addEventListener("click", (event) => {
      const button = event.target.closest("[data-report-src]");
      if (!button) return;

      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = button.querySelector("img").getAttribute("src");
      video.setAttribute("aria-labelledby", button.dataset.reportHeading);
      video.tabIndex = 0;
      video.addEventListener("play", () => {
        if (activeVideo && activeVideo !== video) activeVideo.pause();
        activeVideo = video;
      });
      video.addEventListener("error", () => {
        if (activeVideo === video) activeVideo = undefined;
        if (!video.isConnected) return;
        const restoreFocus = document.activeElement === video;
        const status = button.querySelector("span");
        status.textContent = "Video unavailable - retry";
        status.removeAttribute("aria-hidden");
        button.setAttribute("aria-label", `${button.getAttribute("aria-label")} (retry)`);
        video.replaceWith(button);
        if (restoreFocus) button.focus();
      }, { once: true });

      video.src = button.dataset.reportSrc;
      button.replaceWith(video);
      video.focus({ preventScroll: true });
      video.play().catch(() => {
        // Native controls remain available if the browser blocks playback.
      });
    });
  }

  function renderProjects(container) {
    container.innerHTML = `
      ${pageHeader(
        "Portfolio",
        "Projects",
        "Explore web development, graphic design, networking, and other academic and personal work."
      )}

      <nav class="reports-jump" aria-label="CCNA 2 reports">
        <a class="button ghost" href="#ccna-chapter-reports">Browse CCNA 2 chapter reports</a>
        <a class="button ghost" href="#ccna-reports">Browse CCNA 2 single-slide reports</a>
      </nav>
      <div class="filter-bar" data-project-filters>
        ${[
          "All Projects",
          "Web Development",
          "Graphic Design",
          "Database Management",
          "Computer Networking",
          "Academic Projects",
          "Personal Projects"
        ].map((filter, index) => `
          <button
            type="button"
            class="${index === 0 ? "active" : ""}"
            aria-pressed="${index === 0}"
            data-filter="${filter}"
          >
            ${filter}
          </button>
        `).join("")}
      </div>

      <div id="projects-content">
        ${data.projects.length
          ? projectGrid(data.projects)
          : emptyState(
              "Projects will be added soon as I continue building and improving my technical skills.",
              "folder-code"
            )}
      </div>
      <div id="project-reports">
        ${chapterReports()}
        ${networkingReports()}
      </div>
    `;

    bindProjectFilters();
    bindNetworkingReports(container.querySelector("#project-reports"));
  }

  function bindProjectFilters() {
    const container = document.querySelector("#projects-content");
    const filterButtons = document.querySelectorAll("[data-project-filters] button");

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        const filter = button.dataset.filter;
        const filteredProjects =
          filter === "All Projects"
            ? data.projects
            : data.projects.filter((project) => project.category === filter);

        container.innerHTML = filteredProjects.length
          ? projectGrid(filteredProjects)
          : emptyState("No projects are available in this category yet.", "folder-code");

        window.lucide?.createIcons({ root: container });
      });
    });
  }

  function renderEducation(container) {
    container.innerHTML = `
      ${pageHeader(
        "Academic journey",
        "Education",
        "From elementary school to my current studies in information technology."
      )}

      <ol class="timeline education-timeline" role="list" aria-label="Academic journey">
        ${data.education.map((item) => `
          <li class="timeline-item reveal ${item.status ? "current" : ""}">
            <div class="timeline-marker" aria-hidden="true">
              <i data-lucide="${item.icon}"></i>
            </div>
            <div class="timeline-card panel">
              <div class="timeline-meta">
                <span>${item.level}</span>
                ${item.status ? `<span class="status-pill">${item.status}</span>` : ""}
              </div>
              <h2>${item.institution}</h2>
              ${item.program ? `<h3>${item.program}</h3>` : ""}
              ${item.detail ? `<p>${item.detail}</p>` : ""}
              ${item.years ? `<p class="timeline-years">${item.years}</p>` : ""}
            </div>
          </li>
        `).join("")}
      </ol>
    `;
  }

  function certificateGrid(certificates) {
    return `
      <div class="project-grid">
        ${certificates.map((certificate) => `
          <article class="project-card">
            <div class="project-thumb">
              <img
                loading="lazy"
                src="${certificate.image}"
                alt="${certificate.title}"
                class="certificate-card-image"
              >
            </div>
            <div class="project-card-body">
              <span class="card-category">${certificate.category}</span>
              <h3>${certificate.title}</h3>
              <p>${certificate.description}</p>
              <button class="text-button" data-view-certificate="${data.certificates.indexOf(certificate)}">
                View Certificate
              </button>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function certificateSections(certificates) {
    const sections = [
      { category: "DICT CERT", label: "Digital Skills", title: "DICT Certificates" },
      { category: "Coursera", label: "Online Learning", title: "Coursera Certificates" },
      { category: "Networking", label: "Coursera Training", title: "Networking Certificates" }
    ];

    return sections.map(({ category, label, title }) => {
      const categoryCertificates = certificates.filter((certificate) => certificate.category === category);

      return categoryCertificates.length
        ? `
          <section class="certificate-section">
            <div class="section-heading">
              <div>
                <span class="eyebrow">${label}</span>
                <h2>${title}</h2>
              </div>
              <span class="certificate-count">${categoryCertificates.length}</span>
            </div>
            ${certificateGrid(categoryCertificates)}
          </section>
        `
        : "";
    }).join("");
  }

  function renderCertificates(container) {
    container.innerHTML = `
      ${pageHeader(
        "Recognition",
        "Certificates",
        "Professional certifications and academic achievements."
      )}

      ${data.certificates.length
        ? `
          <div class="filter-bar" id="certificate-filters">
            ${["All Certificates", ...new Set(data.certificates.map((item) => item.category))]
              .map((filter, index) => `
                <button
                  class="${index === 0 ? "active" : ""}"
                  data-certificate-filter="${filter}"
                  aria-pressed="${index === 0}"
                >
                  ${filter}
                </button>
              `).join("")}
          </div>
          <div id="certificates-content">
            ${certificateSections(data.certificates)}
          </div>
        `
        : `
          <div id="certificates-content">
            ${emptyState(
              "Certificates, training experiences, and achievements will be added as I continue my academic and professional journey.",
              "badge-check"
            )}
          </div>
        `}
    `;

    bindCertificateFilters();
  }

  function bindCertificateFilters() {
    const container = document.querySelector("#certificates-content");

    if (!container) {
      return;
    }

    document.querySelectorAll("[data-certificate-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-certificate-filter]").forEach((item) => {
          item.classList.toggle("active", item === button);
          item.setAttribute("aria-pressed", String(item === button));
        });

        const filter = button.dataset.certificateFilter;
        const filteredCertificates =
          filter === "All Certificates"
            ? data.certificates
            : data.certificates.filter((certificate) => certificate.category === filter);

        container.innerHTML = filteredCertificates.length
          ? (filter === "All Certificates"
              ? certificateSections(filteredCertificates)
              : certificateGrid(filteredCertificates))
          : emptyState("No certificates are available in this category yet.", "badge-check");

        window.lucide?.createIcons({ root: container });
      });
    });
  }

  function renderExperience(container) {
    container.innerHTML = `
      ${pageHeader(
        "Growth in progress",
        "Experience",
        "The practical foundation I am building for future professional opportunities."
      )}

      ${data.experience.length
        ? `
          <section class="timeline">
            ${data.experience.map((item) => `
              <article class="timeline-item reveal">
                <div class="timeline-marker">
                  <i data-lucide="briefcase-business"></i>
                </div>
                <div class="timeline-card panel">
                  <div class="timeline-meta">
                    <span>${item.category}</span>
                  </div>
                  <h2>${item.position}</h2>
                  <h3>${item.organization}</h3>
                  <p>${item.startDate} - ${item.endDate}</p>
                  <p>${item.responsibilities.join(" ")}</p>
                </div>
              </article>
            `).join("")}
          </section>
        `
        : `
          <section class="experience-focus panel reveal">
            <div>
              <span class="eyebrow">Currently developing</span>
              <h2>Preparing for my first professional opportunity</h2>
              <p>I am strengthening my skills through coursework, independent learning, certificate programs, and hands-on web development. I am ready to contribute, learn from a team, and take responsibility for meaningful work.</p>
            </div>
            <ul>
              <li><i data-lucide="code-2"></i><span><strong>Web development</strong>Responsive interfaces with HTML, CSS, and JavaScript</span></li>
              <li><i data-lucide="database"></i><span><strong>Data foundations</strong>Relational database concepts using MySQL and SQL</span></li>
              <li><i data-lucide="network"></i><span><strong>Networking</strong>Routing concepts and Cisco networking fundamentals</span></li>
            </ul>
            <a class="button primary" href="contact.html">Discuss an opportunity</a>
          </section>
        `}
    `;
  }

  function renderContact(container) {
    container.innerHTML = `
      ${pageHeader(
        "Get in touch",
        "Contact",
        "Let's connect about learning opportunities, collaboration, or projects."
      )}

      <section class="contact-grid reveal">
        <div class="contact-info panel">
          <h2>Contact Information</h2>

          <a href="mailto:${data.personal.email}">
            <i data-lucide="mail"></i>
            <div>
              <span>Email</span>
              <strong>${data.personal.email}</strong>
            </div>
          </a>

          <a href="tel:${data.personal.phone.replace(/\s/g, "")}">
            <i data-lucide="phone"></i>
            <div>
              <span>Phone</span>
              <strong>${data.personal.phone}</strong>
            </div>
          </a>

          <div class="contact-row">
            <i data-lucide="map-pin"></i>
            <div>
              <span>Location</span>
              <strong>${data.personal.location}</strong>
            </div>
          </div>

          ${data.social.facebook ? `
            <a href="${data.social.facebook}" target="_blank" rel="noopener">
              <i data-lucide="facebook"></i>
              <div>
                <span>Facebook</span>
                <strong>Visit profile</strong>
              </div>
            </a>
          ` : ""}
        </div>

        <form class="contact-form panel" id="contact-form" novalidate>
          <h2>Send a Message</h2>
          <p class="form-intro">Share a little about your opportunity or project. This form opens your email app with the details ready to send.</p>

          <div class="form-grid">
            <label>
              Full Name
              <input name="name" type="text" required autocomplete="name">
            </label>

            <label>
              Email Address
              <input name="email" type="email" required autocomplete="email">
            </label>

            <label class="full">
              Subject
              <input name="subject" type="text" required>
            </label>

            <label class="full">
              Message
              <textarea name="message" rows="6" required></textarea>
            </label>
          </div>

          <div id="form-status" role="status" aria-live="polite"></div>

          <div class="form-actions">
            <button class="button primary" type="submit">
              <i data-lucide="send"></i>
              <span>Send Message</span>
            </button>
            <a class="button ghost" id="email-app-link" href="#">
              Email directly
            </a>
          </div>
        </form>
      </section>
    `;
  }

  function bindContactForm(container, signal) {
    const form = container.querySelector("#contact-form");
    const status = container.querySelector("#form-status");
    const mailto = container.querySelector("#email-app-link");
    const endpoint = form.dataset.endpoint || "";

    mailto.href = `mailto:${data.personal.email}`;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please complete all required fields with a valid email address.";
        status.className = "form-status error";
        form.reportValidity();
        return;
      }
      if (!endpoint) {
        const formData = new FormData(form);
        const subject = encodeURIComponent(formData.get("subject"));
        const body = encodeURIComponent(
          `Hello Jonathan,\n\n${formData.get("message")}\n\nFrom: ${formData.get("name")}\nEmail: ${formData.get("email")}`
        );
        status.textContent = "Opening your email app with this message...";
        status.className = "form-status success";
        window.location.href = `mailto:${data.personal.email}?subject=${subject}&body=${body}`;
        return;
      }
      const submit = form.querySelector("[type='submit']");
      submit.disabled = true;
      submit.innerHTML = '<span class="spinner"></span> Sending...';
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          signal,
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        status.textContent = "Your message was sent successfully.";
        status.className = "form-status success";
      } catch {
        if (!signal.aborted) {
          status.textContent = "Your message could not be sent. Please try the email application option.";
          status.className = "form-status error";
        }
      } finally {
        if (!signal.aborted) {
          submit.disabled = false;
          submit.innerHTML = '<i data-lucide="send"></i><span>Send Message</span>';
          window.lucide?.createIcons({ root: submit });
        }
      }
    });
  }

  const renderers = {
    home: renderHome,
    about: renderAbout,
    skills: renderSkills,
    projects: renderProjects,
    education: renderEducation,
    certificates: renderCertificates,
    experience: renderExperience,
    contact: renderContact
  };

  let dismissModal;

  function openModal(content, panelClass = "") {
    dismissModal?.(false);
    const previouslyFocused = document.activeElement;
    const pageShell = document.querySelector("[data-page-shell]");
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "presentation");
    modal.innerHTML = `
      <section class="modal-panel ${panelClass}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button class="icon-button modal-close" type="button" aria-label="Close modal">
          <i data-lucide="x" aria-hidden="true">&times;</i>
        </button>
        ${content}
      </section>
    `;

    document.body.appendChild(modal);

    function closeModal(restoreFocus = true) {
      document.removeEventListener("keydown", handleModalKeydown);
      modal.remove();
      pageShell.inert = false;
      document.body.classList.remove("modal-open");
      dismissModal = undefined;
      if (restoreFocus) previouslyFocused?.focus();
    }

    modal.querySelector(".modal-close").addEventListener("click", () => closeModal());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    function handleModalKeydown(event) {
      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "Tab") {
        const controls = modal.querySelectorAll("button, a[href]");
        const first = controls[0];
        const last = controls[controls.length - 1];
        const boundary = event.shiftKey ? first : last;
        if (document.activeElement === boundary) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
    }

    dismissModal = closeModal;
    document.addEventListener("keydown", handleModalKeydown);
    document.body.classList.add("modal-open");
    pageShell.inert = true;

    if (window.lucide) {
      lucide.createIcons({ root: modal });
    }

    modal.querySelector(".modal-close").focus();
  }

  function projectGalleryGrid(gallery) {
    return `
      <div class="project-gallery-grid">
        ${gallery.map((artwork) => `
          <a class="project-gallery-item" href="${artwork.image}" target="_blank" rel="noopener">
            <img src="${artwork.preview || artwork.image}" alt="${artwork.alt}" loading="lazy" decoding="async">
            <span class="project-gallery-caption">
              ${artwork.title}
              <i data-lucide="external-link" aria-hidden="true"></i>
            </span>
          </a>
        `).join("")}
      </div>
    `;
  }

  function openProjectModal(project) {
    if (!project) {
      return;
    }

    const hasGallery = project.gallery?.length > 0;
    const hasDocumentGallery = project.pdf?.gallery?.length > 0;

    openModal(`
      <span class="card-category">${project.category}</span>
      <h2 id="modal-title">${project.title}</h2>
      <p>${project.detailedDescription || project.description}</p>
      ${project.technologies?.length
        ? `<p><strong>Technologies:</strong> ${project.technologies.join(", ")}</p>`
        : ""}
      ${project.completionDate
        ? `<p><strong>Completed:</strong> ${project.completionDate}</p>`
        : ""}
      ${hasGallery ? `
        <section class="project-gallery" aria-labelledby="project-gallery-title">
          <h3 id="project-gallery-title">Design Gallery</h3>
          <p>Select a design to open the full-size image in a new tab.</p>
          ${projectGalleryGrid(project.gallery)}
        </section>
      ` : ""}
      ${project.pdf ? `
        <section class="project-document" aria-labelledby="project-document-title">
          <h3 id="project-document-title">${project.pdf.title}</h3>
          <p>${project.pdf.description}</p>
          ${hasDocumentGallery ? projectGalleryGrid(project.pdf.gallery) : ""}
          <div class="modal-links">
            <a class="button primary" href="${project.pdf.file}" target="_blank" rel="noopener"
              aria-label="View PDF in a new tab">
              <i data-lucide="external-link" aria-hidden="true"></i>View PDF
            </a>
            <a class="button secondary" href="${project.pdf.file}" download>
              <i data-lucide="download" aria-hidden="true"></i>Download PDF
            </a>
          </div>
        </section>
      ` : ""}
      ${project.github || project.liveDemo ? `
        <div class="modal-links">
          ${project.github ? `
            <a class="button secondary" href="${project.github}" target="_blank" rel="noopener">
              <i data-lucide="github"></i>GitHub
            </a>
          ` : ""}
          ${project.liveDemo ? `
            <a class="button primary" href="${project.liveDemo}" target="_blank" rel="noopener">
              <i data-lucide="external-link"></i>Live Demo
            </a>
          ` : ""}
        </div>
      ` : ""}
    `, hasGallery || hasDocumentGallery ? "modal-panel-gallery" : "");
  }

  function openCertificateModal(certificate) {
    if (!certificate) {
      return;
    }

    openModal(`
      <span class="card-category">${certificate.category}</span>
      <h2 id="modal-title">${certificate.title}</h2>
      ${certificate.image
        ? `<img class="certificate-preview" src="${certificate.image}" alt="${certificate.title}">`
        : ""}
      <p>${certificate.description || ""}</p>
      ${certificate.issuer ? `<p><strong>Issued by:</strong> ${certificate.issuer}</p>` : ""}
      ${certificate.dateIssued ? `<p><strong>Date:</strong> ${certificate.dateIssued}</p>` : ""}
      ${certificate.credentialUrl || certificate.pdf
        ? `
          <div class="modal-links">
            ${certificate.credentialUrl
              ? `<a class="button primary" href="${certificate.credentialUrl}" target="_blank" rel="noopener">View Credential</a>`
              : ""}
            ${certificate.pdf
              ? `
                <a class="button secondary" href="${certificate.pdf}" target="_blank" rel="noopener">Open PDF</a>
                <a class="button secondary" href="${certificate.pdf}" download>Download PDF</a>
              `
              : ""}
          </div>
        `
        : ""}
    `);
  }

  renderShell();

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", window.toggleTheme);
  });

  window.setTheme(document.documentElement.dataset.theme);

  const backToTop = document.querySelector(".back-to-top");
  const pageContent = document.querySelector("#page-content");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  pageContent.addEventListener("click", (event) => {
    const projectButton = event.target.closest("[data-view-project]");
    const certificateButton = event.target.closest("[data-view-certificate]");
    const resumeButton = event.target.closest("[data-resume]");

    if (resumeButton && data.personal.resumeFile) {
      window.open(data.personal.resumeFile, "_blank", "noopener");
    }

    if (projectButton) {
      openProjectModal(data.projects[Number(projectButton.dataset.viewProject)]);
    }

    if (certificateButton) {
      openCertificateModal(
        data.certificates[Number(certificateButton.dataset.viewCertificate)]
      );
    }
  });

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, revealObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 })
    : null;

  let pageController;

  function renderPageContent(page) {
    dismissModal?.(false);
    observer?.disconnect();
    pageController?.abort();
    pageContent.querySelectorAll("video").forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });

    renderers[page](pageContent);
    if (page === "contact") {
      pageController = new AbortController();
      bindContactForm(pageContent, pageController.signal);
    } else {
      pageController = undefined;
    }

    pageContent.querySelectorAll(".reveal").forEach((element) => {
      if (observer) {
        observer.observe(element);
      } else {
        element.classList.add("revealed");
      }
    });
    window.lucide?.createIcons({ root: pageContent });
  }

  renderPageContent(document.body.dataset.page);
  window.initializeNavigation(navigationItems, renderPageContent);
})();
