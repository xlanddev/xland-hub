/* ==========================================
   XLAND HUB 7.0
   CINEMATIC SCROLL REVEAL
========================================== */

(() => {
    "use strict";

    const cards = document.querySelectorAll(".reveal-card");

    if (!cards.length) return;

    const showAll = () => {
        cards.forEach(card => {
            card.classList.add("xland-revealed");
        });
    };

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
    ) {
        showAll();
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("xland-revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    cards.forEach((card, index) => {
        card.style.transitionDelay = `${(index % 3) * 100}ms`;
        observer.observe(card);
    });

    // Keep content visible when switching back to OLD.
    window.addEventListener("xland:experience-change", (event) => {
        if (event.detail?.mode === "old") {
            cards.forEach(card => {
                card.classList.add("xland-revealed");
            });
        }
    });

})();