(() => {
    "use strict";

    const STORAGE_KEY = "kaushal-portfolio-theme";
    const DEFAULT_THEME = "monochrome";
    const MOBILE_BREAKPOINT = 700;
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
            try {
                localStorage.setItem(STORAGE_KEY, selected);
            } catch (error) {
                console.warn("Theme preference could not be saved:", error);
            }
        }
    }

    function closeMenu(navbar, toggle) {
        navbar.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
    }

    function createNavigation(navbar, index) {
        let links = navbar.querySelector(".nav-links");

        // Project detail pages use a back link instead of the homepage section links.
        if (!links && navbar.classList.contains("project-nav")) {
            links = document.createElement("div");
            links.className = "nav-links project-nav-links";
            const backLink = navbar.querySelector(".back-link");
            if (backLink) links.appendChild(backLink);
            navbar.appendChild(links);
        }

        if (!links) return null;

        if (!links.id) links.id = `kaushal-nav-menu-${index}`;

        const toggle = document.createElement("button");
        toggle.className = "nav-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-label", "Open navigation menu");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", links.id);
        toggle.innerHTML = "<span></span><span></span><span></span>";
        navbar.appendChild(toggle);

        toggle.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("menu-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        links.querySelectorAll("a[href]").forEach(link => {
            link.addEventListener("click", () => closeMenu(navbar, toggle));
        });

        document.addEventListener("click", event => {
            if (!navbar.contains(event.target)) closeMenu(navbar, toggle);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu(navbar, toggle);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > MOBILE_BREAKPOINT) closeMenu(navbar, toggle);
        });

        return links;
    }

    function createThemeControl(links, index) {
        if (!links || links.querySelector(".theme-control")) return;

        const control = document.createElement("div");
        control.className = "theme-control";
        const selectId = `kaushal-theme-select-${index}`;
        control.innerHTML = `
            <label for="${selectId}">APPEARANCE</label>
            <select class="theme-select" id="${selectId}" aria-label="Choose portfolio theme">
                ${THEMES.map(theme => `<option value="${theme.value}">${theme.label}</option>`).join("")}
            </select>
            <button class="theme-reset" type="button" title="Reset to Monochrome" aria-label="Reset theme to Monochrome">RESET</button>
        `;

        links.appendChild(control);
        control.querySelector(".theme-select").addEventListener("change", event => {
            applyTheme(event.target.value);
        });
        control.querySelector(".theme-reset").addEventListener("click", () => {
            applyTheme(DEFAULT_THEME);
        });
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

        document.querySelectorAll(".navbar, .project-nav").forEach((navbar, index) => {
            const links = createNavigation(navbar, index + 1);
            createThemeControl(links, index + 1);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
