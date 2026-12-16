
/* =========================================
   XLAND HUB 7.0
   OLD / NEW EXPERIENCE SWITCH
========================================= */

(() => {
    "use strict";

    const STORAGE_KEY = "xland_hub_experience";

    const validModes = ["old", "new"];

    function getSavedMode() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return validModes.includes(saved) ? saved : "old";
        } catch (error) {
            return "old";
        }
    }

    function applyMode(mode) {
        if (!validModes.includes(mode)) {
            mode = "old";
        }

        document.body.classList.toggle(
            "xland-new-mode",
            mode === "new"
        );

        document.documentElement.dataset.xlandExperience = mode;

        document.querySelectorAll(
            "[data-experience]"
        ).forEach(button => {
            const selected = button.dataset.experience === mode;

            button.classList.toggle("active", selected);
            button.setAttribute(
                "aria-pressed",
                selected ? "true" : "false"
            );
        });

        try {
            localStorage.setItem(STORAGE_KEY, mode);
        } catch (error) {
            console.warn("Could not save Xland experience preference.");
        }

        window.dispatchEvent(
            new CustomEvent("xland:experience-change", {
                detail: { mode }
            })
        );
    }

    // Handle all OLD / NEW buttons
    document.addEventListener("click", event => {
        const button = event.target.closest("[data-experience]");

        if (!button) return;

        applyMode(button.dataset.experience);
    });

    // Apply saved preference
    const savedMode = getSavedMode();

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            applyMode(savedMode);
        }, { once: true });
    } else {
        applyMode(savedMode);
    }

    // Optional public API
    window.XlandExperience = {
        setMode: applyMode,
        getMode: getSavedMode
    };

})();
