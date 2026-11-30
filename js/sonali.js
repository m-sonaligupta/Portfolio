(() => {
  "use strict";

  // 1. Shared browser storage. The site still works when storage is blocked.
  const root = document.documentElement;
  const themeButton = document.querySelector(".theme");
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("#nav");
  const storageNotice = document.querySelector("#storage-notice");

  function notifyStorageFailure() {
    if (storageNotice) {
      storageNotice.hidden = false;
      storageNotice.textContent = "Browser storage is unavailable. Learning progress cannot be saved after you leave this page.";
    }
  }

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      notifyStorageFailure();
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      notifyStorageFailure();
      return false;
    }
  }

  // 2. Theme controls: update the page and remember the selected mode.
  function applyTheme(value) {
    root.dataset.theme = value === "light" ? "light" : "dark";
    if (!themeButton) return;

    const next = root.dataset.theme === "dark" ? "light" : "dark";
    themeButton.textContent = next === "light" ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  applyTheme(readStorage("sg-portfolio-theme") || "dark");
  if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener("click", () => {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
      const saved = writeStorage("sg-portfolio-theme", root.dataset.theme);
      if (!saved) {
        themeButton.title = "Theme applies to this page only; browser storage is unavailable.";
      }
    });
  }

  // 3. Responsive navigation: keep keyboard focus visible after closing.
  if (menuButton && nav) {
    const small = matchMedia("(max-width: 800px)");

    function setMenu(open) {
      nav.hidden = small.matches && !open;
      menuButton.setAttribute("aria-expanded", String(small.matches && open));
    }

    menuButton.hidden = false;
    setMenu(false);
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (!small.matches) return;
        const target = document.getElementById(link.hash.slice(1));
        setMenu(false);
        if (target) target.focus({ preventScroll: true });
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });

    function handleResize() {
      const focusWasInNav = nav.contains(document.activeElement);
      const focusWasOnMenu = document.activeElement === menuButton;
      setMenu(false);
      if (small.matches && focusWasInNav) menuButton.focus();
      if (!small.matches && focusWasOnMenu) nav.querySelector("a")?.focus();
    }
    if (small.addEventListener) {
      small.addEventListener("change", handleResize);
    } else {
      small.addListener(handleResize);
    }
  }

  // 4. Learning dashboard: count checked milestones, not skill proficiency.
  const milestones = Array.from(document.querySelectorAll("[data-milestone]"));
  const progress = document.querySelector("#progress");
  const count = document.querySelector("#progress-count");

  if (milestones.length && progress && count) {
    function updateProgress() {
      const completed = milestones.filter(input => input.checked).length;
      progress.max = milestones.length;
      progress.value = completed;
      count.textContent = completed + " of " + milestones.length + " milestones completed";
    }

    milestones.forEach(input => {
      const key = "sg-portfolio-milestone-" + input.dataset.milestone;
      input.checked = readStorage(key) === "true";
      input.disabled = false;
      input.addEventListener("change", () => {
        writeStorage(key, String(input.checked));
        updateProgress();
      });
    });
    updateProgress();
  }
})();
