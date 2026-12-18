(function () {
  const toggles = document.querySelectorAll("[data-addon-toggle]");
  const panels = document.querySelectorAll("[data-addon-content]");
  const keyPrefix = "registry:addon:";

  function isEnabled(name) {
    return localStorage.getItem(keyPrefix + name) === "on";
  }

  function syncAddons() {
    try {
      for (const toggle of toggles) {
        toggle.checked = isEnabled(toggle.dataset.addonToggle);
        toggle.closest(".registry-addons").hidden = false;
      }
      for (const panel of panels) {
        panel.hidden = !isEnabled(panel.dataset.addonContent);
      }
    } catch {
      // Storage is unavailable. Keep the enhancement hidden.
      for (const toggle of toggles) toggle.closest(".registry-addons").hidden = true;
      for (const panel of panels) panel.hidden = true;
    }
  }

  for (const toggle of toggles) {
    toggle.addEventListener("change", function () {
      try {
        localStorage.setItem(keyPrefix + toggle.dataset.addonToggle, toggle.checked ? "on" : "off");
      } catch {
        // Restore the displayed setting if the browser rejects the write.
      }
      syncAddons();
    });
  }

  syncAddons();
  window.addEventListener("pageshow", syncAddons);
  window.addEventListener("storage", syncAddons);
})();
