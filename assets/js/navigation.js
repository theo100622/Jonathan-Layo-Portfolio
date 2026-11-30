(function () {
  function initializeNavigation() {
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

    const page = body.dataset.page;

    document.querySelectorAll(".nav-link").forEach((link) => {
      if (link.dataset.page === page) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initializeNavigation);
  } else {
    initializeNavigation();
  }
})();
