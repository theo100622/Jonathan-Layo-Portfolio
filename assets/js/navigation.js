(function () {
  window.initializeNavigation = function (items, renderPage) {
    const body = document.body;
    const backdrop = document.querySelector(".nav-backdrop");
    const collapseButton = document.querySelector("[data-sidebar-collapse]");
    const menuButton = document.querySelector("[data-mobile-menu]");

    const savedCollapsed =
      localStorage.getItem("jl-sidebar-collapsed") === "true";

    if (savedCollapsed) {
      body.classList.add("sidebar-collapsed");
    }

    function setMobile(open) {
      body.classList.toggle("nav-open", open);

      if (menuButton) {
        menuButton.setAttribute("aria-expanded", String(open));
      }
    }

    if (collapseButton) {
      collapseButton.addEventListener("click", () => {
        body.classList.toggle("sidebar-collapsed");
        localStorage.setItem(
          "jl-sidebar-collapsed",
          String(body.classList.contains("sidebar-collapsed"))
        );
      });
    }

    if (menuButton) {
      menuButton.addEventListener("click", () => {
        setMobile(!body.classList.contains("nav-open"));
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => setMobile(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMobile(false);
      }
    });

    const links = document.querySelectorAll(".nav-link");
    const content = document.querySelector("#page-content");

    function updateActiveLink() {
      links.forEach((link) => {
        const active = link.dataset.page === body.dataset.page;
        link.classList.toggle("active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function findFragment(url) {
      if (!url.hash) return null;
      try {
        return document.getElementById(decodeURIComponent(url.hash.slice(1)));
      } catch {
        return null;
      }
    }

    updateActiveLink();
    findFragment(new URL(location.href))?.scrollIntoView({ behavior: "instant" });

    if (!/^https?:$/.test(location.protocol) || !history.pushState) return;

    const directory = new URL(".", location.href);
    const routes = new Map();

    items.forEach(([page, , file, , title]) => {
      const route = { page, title };
      routes.set(new URL(file, directory).pathname, route);
      routes.set(new URL(file.replace(/\.html$/, ""), directory).pathname, route);
      if (page === "home") routes.set(directory.pathname, route);
    });

    function findRoute(url) {
      return url.origin === location.origin ? routes.get(url.pathname) : undefined;
    }

    // Store viewport coordinates per history entry, even when a URL appears twice.
    const positions = new Map();
    const entryPrefix = performance.timeOrigin;
    let sequence = 0;
    let currentEntry;
    let pageAnimation;

    function newEntry() {
      return `${entryPrefix}-${++sequence}`;
    }

    try {
      currentEntry = history.state?.portfolioEntry || newEntry();
      history.replaceState({ ...history.state, portfolioEntry: currentEntry }, "");
      history.scrollRestoration = "manual";
    } catch {
      return;
    }

    function savePosition() {
      positions.set(currentEntry, { left: window.scrollX, top: window.scrollY });
    }

    function showPage(url, route, position) {
      setMobile(false);
      const changed = route.page !== body.dataset.page;

      if (changed) {
        pageAnimation?.cancel();
        body.dataset.page = route.page;
        renderPage(route.page);
        document.title = route.title;
        updateActiveLink();
      }

      const fragment = findFragment(url);
      if (changed || !position) {
        const focusTarget = fragment || content;
        if (focusTarget.tabIndex < 0 && !focusTarget.hasAttribute("tabindex")) {
          focusTarget.tabIndex = -1;
        }
        focusTarget.focus({ preventScroll: true });
      }

      if (position) {
        window.scrollTo({ ...position, behavior: "instant" });
      } else if (fragment) {
        fragment.scrollIntoView({ behavior: changed ? "instant" : "auto" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }

      if (changed && content.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        pageAnimation = content.animate([{ opacity: 0.9 }, { opacity: 1 }], {
          duration: 180,
          easing: "ease-out"
        });
      }
    }

    function fallback(url) {
      if (url.href === location.href) {
        location.reload();
      } else {
        location.assign(url.href);
      }
    }

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest("a[href]");
      if (!link || (link.target && link.target !== "_self") ||
          link.hasAttribute("download") || link.relList.contains("external")) return;

      const url = new URL(link.href);
      const route = findRoute(url);
      if (!route) return;

      event.preventDefault();
      try {
        if (url.href !== location.href) {
          savePosition();
          const entry = newEntry();
          history.pushState({ portfolioEntry: entry }, "", url);
          currentEntry = entry;
        }
        showPage(url, route);
      } catch {
        fallback(url);
      }
    });

    window.addEventListener("popstate", (event) => {
      const url = new URL(location.href);
      const route = findRoute(url);

      try {
        if (!route) {
          fallback(url);
          return;
        }
        savePosition();
        currentEntry = event.state?.portfolioEntry || newEntry();
        if (!event.state?.portfolioEntry) {
          history.replaceState({ ...event.state, portfolioEntry: currentEntry }, "");
        }
        showPage(url, route, positions.get(currentEntry));
      } catch {
        fallback(url);
      }
    });
  };
})();
