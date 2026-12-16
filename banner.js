
/* =====================================================
   XLAND ADS 3.0
   CINEMATIC MEDIUM SLIDER
   ADVANCED IMAGE LOADING SYSTEM
   Auto Play / Pause / Progress / Swipe / Navigation
===================================================== */

(() => {
    "use strict";

    const root = document.getElementById("xlandBanner");

    if (!root) {
        console.warn("[XLAND ADS] Banner element not found.");
        return;
    }

    /* ================================================
       CONFIGURATION
    ================================================ */

    const AUTO_DELAY = 5000;
    const TICK_RATE = 50;
    const EXIT_DURATION = 250;
    const ENTER_DURATION = 480;

    const banners = [
        {
            title: "XLAND GAME",
            text: "وارد دنیایی جدید از بازی، سرگرمی و تجربه‌های متفاوت شو.",
            button: "مشاهده پروژه",
            link: "xland.html",
            eyebrow: "NEXT GENERATION GAMING",
            badge: "✦ FEATURED",
            caption: "DISCOVER YOUR NEXT WORLD",
            color: "#38dfff",
            color2: "#7467ff",
            image: "xland-game.jpg"
        },

        {
            title: "XLAND API",
            text: "قدرت اتصال و توسعه را با سرویس‌های API اکوسیستم XLAND تجربه کن.",
            button: "مشاهده API",
            link: "api.html",
            eyebrow: "DEVELOPER ECOSYSTEM",
            badge: "⚡ DEVELOPER",
            caption: "BUILD SOMETHING POWERFUL",
            color: "#a78bfa",
            color2: "#38bdf8",
            image: "xland-api.jpg"
        },

        {
            title: "XLAND SCRIPT",
            text: "با زبان برنامه‌نویسی XLANG ایده‌هایت را به نرم‌افزار تبدیل کن.",
            button: "شروع برنامه‌نویسی",
            link: "xland-script.html",
            eyebrow: "CREATE WITHOUT LIMITS",
            badge: "✧ CREATOR",
            caption: "TURN IDEAS INTO REALITY",
            color: "#55f0b5",
            color2: "#20b8d5",
            image: "xland-script.jpg"
        },

        {
            title: "ENDLESS ROAD",
            text: "در یک ماجراجویی ترسناک سه‌بعدی قدم بگذار؛ اما مراقب جاده باش!",
            button: "ورود به بازی",
            link: "endless.html",
            eyebrow: "3D HORROR EXPERIENCE",
            badge: "☠ GAME SPOTLIGHT",
            caption: "THE ROAD NEVER ENDS",
            color: "#ff7979",
            color2: "#a855f7",
            image: "endless-road.jpg"
        }
    ];

    /* ================================================
       ELEMENTS
    ================================================ */

    const content = root.querySelector(".banner-content");
    const title = document.getElementById("banner-title");
    const description = document.getElementById("banner-text");
    const link = document.getElementById("banner-link");
    const linkText = document.getElementById("banner-link-text");

    const badge = document.getElementById("bannerBadge");
    const eyebrow = document.getElementById("bannerEyebrow");
    const caption = document.getElementById("bannerCaption");

    const counter = document.getElementById("bannerCounter");
    const pauseButton = document.getElementById("bannerPause");

    const progress = document.getElementById("bannerProgress");
    const indicators = document.getElementById("bannerIndicators");

    const previousButton = root.querySelector(".banner-btn.prev");
    const nextButton = root.querySelector(".banner-btn.next");
    const backdrop = root.querySelector(".banner-backdrop");

    if (
        !content ||
        !title ||
        !description ||
        !link ||
        !linkText ||
        !badge ||
        !eyebrow ||
        !caption ||
        !counter ||
        !pauseButton ||
        !progress ||
        !indicators ||
        !previousButton ||
        !nextButton ||
        !backdrop
    ) {
        console.error("[XLAND ADS] Required HTML elements are missing.");
        return;
    }

    /* ================================================
       STATE
    ================================================ */

    let currentIndex = 0;
    let elapsed = 0;
    let isTransitioning = false;
    let manuallyPaused = false;

    const pauseReasons = new Set();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let transitionTimeout = null;

    /* ================================================
       IMAGE CACHE
    ================================================ */

    const bannerImageCache = new Map();

    /* ================================================
       HELPERS
    ================================================ */

    function hexToRgba(hex, alpha) {
        const clean = hex.replace("#", "");

        const full = clean.length === 3
            ? clean.split("").map(char => char + char).join("")
            : clean;

        const number = parseInt(full, 16);

        if (Number.isNaN(number)) {
            return `rgba(56, 223, 255, ${alpha})`;
        }

        const red = (number >> 16) & 255;
        const green = (number >> 8) & 255;
        const blue = number & 255;

        return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    }

    function updatePauseButton() {
        const paused = manuallyPaused;

        pauseButton.textContent = paused ? "▶" : "Ⅱ";

        pauseButton.setAttribute(
            "aria-label",
            paused ? "ادامه پخش خودکار" : "توقف پخش خودکار"
        );

        pauseButton.title = paused ? "Play" : "Pause";
    }

    function updateProgress() {
        const percentage = Math.min(
            (elapsed / AUTO_DELAY) * 100,
            100
        );

        progress.style.width = percentage + "%";
    }

    function resetProgress() {
        elapsed = 0;
        updateProgress();
    }

    /* ================================================
       IMAGE LOADING SYSTEM
    ================================================ */

    function updateBannerImage(banner) {
        const imageStatus = bannerImageCache.get(banner.image);

        if (imageStatus === false) {

            root.style.setProperty(
                "--banner-image",
                "none"
            );

            root.classList.add("banner-image-fallback");

            return;
        }

        if (imageStatus !== true) {

            root.style.setProperty(
                "--banner-image",
                "none"
            );

            root.classList.add("banner-image-loading");

            return;
        }

        root.classList.remove("banner-image-fallback");
        root.classList.remove("banner-image-loading");

        root.style.setProperty(
            "--banner-image",
            `url("${banner.image}")`
        );
    }

    function preloadBannerImages() {

        banners.forEach((banner) => {

            if (bannerImageCache.has(banner.image)) {
                return;
            }

            bannerImageCache.set(banner.image, null);

            const image = new Image();

            image.onload = () => {

                bannerImageCache.set(banner.image, true);

                console.log(
                    "[XLAND ADS] Image loaded:",
                    banner.title
                );

                if (banners[currentIndex] === banner) {
                    updateBannerImage(banner);
                }
            };

            image.onerror = () => {

                bannerImageCache.set(banner.image, false);

                console.warn(
                    "[XLAND ADS] Image failed:",
                    banner.title,
                    banner.image
                );

                if (banners[currentIndex] === banner) {
                    updateBannerImage(banner);
                }
            };

            image.src = banner.image;
        });
    }

    /* ================================================
       INDICATORS
    ================================================ */

    function createIndicators() {
        indicators.replaceChildren();

        banners.forEach((banner, index) => {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "dot";

            dot.setAttribute(
                "aria-label",
                `نمایش تبلیغ ${index + 1}: ${banner.title}`
            );

            dot.addEventListener("click", () => {
                changeBanner(index);
            });

            indicators.appendChild(dot);
        });
    }

    function updateIndicators() {
        const dots = indicators.querySelectorAll(".dot");

        dots.forEach((dot, index) => {
            const active = index === currentIndex;

            dot.classList.toggle("active", active);

            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    }

    /* ================================================
       RENDER BANNER
    ================================================ */

    function renderBanner(index) {
        const banner = banners[index];

        title.textContent = banner.title;
        description.textContent = banner.text;

        link.href = banner.link;
        linkText.textContent = banner.button;

        badge.textContent = banner.badge;
        eyebrow.textContent = banner.eyebrow;
        caption.textContent = banner.caption;

        counter.textContent =
            `${String(index + 1).padStart(2, "0")} / ${String(banners.length).padStart(2, "0")}`;

        root.style.setProperty("--ad-color", banner.color);
        root.style.setProperty("--ad-color-2", banner.color2);

        root.style.setProperty(
            "--ad-glow",
            hexToRgba(banner.color, 0.30)
        );

        updateBannerImage(banner);
        updateIndicators();
    }

    /* ================================================
       CHANGE BANNER
    ================================================ */

    function changeBanner(newIndex) {
        if (isTransitioning || newIndex === currentIndex) {
            return;
        }

        if (newIndex < 0) {
            newIndex = banners.length - 1;
        }

        if (newIndex >= banners.length) {
            newIndex = 0;
        }

        isTransitioning = true;

        resetProgress();

        if (transitionTimeout !== null) {
            clearTimeout(transitionTimeout);
        }

        if (reducedMotion.matches) {
            currentIndex = newIndex;

            renderBanner(currentIndex);

            isTransitioning = false;
            return;
        }

        content.classList.remove("is-entering");
        content.classList.add("is-exiting");

        root.classList.add("is-changing");

        transitionTimeout = setTimeout(() => {
            currentIndex = newIndex;

            renderBanner(currentIndex);

            content.classList.remove("is-exiting");
            content.classList.add("is-entering");

            root.classList.remove("is-changing");

            transitionTimeout = setTimeout(() => {
                content.classList.remove("is-entering");

                isTransitioning = false;
            }, ENTER_DURATION);

        }, EXIT_DURATION);
    }

    /* ================================================
       NAVIGATION
    ================================================ */

    function nextBanner() {
        changeBanner(currentIndex + 1);
    }

    function previousBanner() {
        changeBanner(currentIndex - 1);
    }

    nextButton.addEventListener("click", nextBanner);
    previousButton.addEventListener("click", previousBanner);

    /* ================================================
       PAUSE / RESUME
    ================================================ */

    pauseButton.addEventListener("click", () => {
        manuallyPaused = !manuallyPaused;

        if (manuallyPaused) {
            pauseReasons.add("manual");
        } else {
            pauseReasons.delete("manual");
        }

        updatePauseButton();
    });

    root.addEventListener("mouseenter", () => {
        pauseReasons.add("hover");
    });

    root.addEventListener("mouseleave", () => {
        pauseReasons.delete("hover");
    });

    root.addEventListener("focusin", () => {
        pauseReasons.add("focus");
    });

    root.addEventListener("focusout", event => {
        if (!root.contains(event.relatedTarget)) {
            pauseReasons.delete("focus");
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            pauseReasons.add("hidden");
        } else {
            pauseReasons.delete("hidden");
        }
    });

    /* ================================================
       TOUCH SWIPE
    ================================================ */

    let touchStartX = 0;
    let touchStartY = 0;

    root.addEventListener("touchstart", event => {
        const touch = event.changedTouches[0];

        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
    }, { passive: true });

    root.addEventListener("touchend", event => {
        const touch = event.changedTouches[0];

        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;

        if (
            Math.abs(deltaX) < 55 ||
            Math.abs(deltaX) < Math.abs(deltaY)
        ) {
            return;
        }

        if (deltaX < 0) {
            nextBanner();
        } else {
            previousBanner();
        }
    }, { passive: true });

    /* ================================================
       AUTOPLAY ENGINE
    ================================================ */

    setInterval(() => {
        if (
            pauseReasons.size > 0 ||
            isTransitioning ||
            document.hidden
        ) {
            return;
        }

        elapsed += TICK_RATE;

        updateProgress();

        if (elapsed >= AUTO_DELAY) {
            nextBanner();
        }

    }, TICK_RATE);

    /* ================================================
       INITIALIZATION
    ================================================ */

    createIndicators();

    preloadBannerImages();

    renderBanner(currentIndex);

    updatePauseButton();
    resetProgress();

    console.log(
        `[XLAND ADS 3.0] Initialized successfully: ${banners.length} advertisements.`
    );

})();
