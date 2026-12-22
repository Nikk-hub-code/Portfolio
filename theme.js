/* =========================================================
   KAUSHAL OS — SHARED PRESET THEME CONTROLLER
   Four curated themes shared by the homepage and project pages.
   ========================================================= */
(() => {
    "use strict";

    const STORAGE_KEY = "kaushal-os-theme";
    const DEFAULT_THEME = "monochrome";
    const THEMES = [
        { value: "monochrome", label: "Monochrome" },
        { value: "arctic-blue", label: "Arctic Blue" },
        { value: "ocean-deep", label: "Ocean Deep" },
        { value: "neon-matrix", label: "Neon Matrix" }
    ];

    const validTheme = value => THEMES.some(theme => theme.value === value);

    function applyTheme(theme, persist = true) {
        const selected = validTheme(theme) ? theme : DEFAULT_THEME;
        document.documentElement.dataset.theme = selected;
        document.documentElement.style.colorScheme = "dark";

        document.querySelectorAll(".theme-select").forEach(select => {
            select.value = selected;
        });

        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, selected); }
            catch (error) { console.warn("Theme preference could not be saved:", error); }
        }
    }

    function createThemeControl() {
        const navbar = document.querySelector(".navbar, .project-nav");
        if (!navbar || navbar.querySelector(".theme-control")) return;

        const control = document.createElement("div");
        control.className = "theme-control";
        control.innerHTML = `
            <label for="kaushal-theme-select">THEME</label>
            <select class="theme-select" id="kaushal-theme-select" aria-label="Choose portfolio theme">
                ${THEMES.map(theme => `<option value="${theme.value}">${theme.label}</option>`).join("")}
            </select>
            <button class="theme-reset" type="button" title="Reset to Monochrome" aria-label="Reset theme to Monochrome">RESET</button>
        `;

        const links = navbar.querySelector(".nav-links");
        if (links) links.appendChild(control);
        else navbar.appendChild(control);

        control.querySelector(".theme-select").addEventListener("change", event => applyTheme(event.target.value));
        control.querySelector(".theme-reset").addEventListener("click", () => applyTheme(DEFAULT_THEME));
    }

    function initialize() {
        let savedTheme = DEFAULT_THEME;
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (validTheme(stored)) savedTheme = stored;
        } catch (error) {
            console.warn("Theme preference could not be read:", error);
        }
        applyTheme(savedTheme, false);
        createThemeControl();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
