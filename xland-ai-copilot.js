
/* =========================================================
   XLAND AI COPILOT 6.0
   NEXUS AI ENGINE
   XLAND HUB
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput = document.getElementById("copilotSearch");
    const searchButton = document.getElementById("copilotSearchButton");

    const resultBox = document.getElementById("copilotResult");
    const noResultBox = document.getElementById("copilotNoResult");

    const resultIcon = document.getElementById("copilotResultIcon");
    const resultTitle = document.getElementById("copilotResultTitle");
    const resultDescription = document.getElementById("copilotResultDescription");
    const resultLink = document.getElementById("copilotResultLink");

    const suggestions = document.querySelectorAll(".copilot-suggestion");

    /* =====================================================
       SAFETY CHECK
    ===================================================== */

    if (!searchInput || !searchButton) {
        console.warn("XLAND NEXUS AI: Search elements not found.");
        return;
    }

    searchInput.setAttribute("autocomplete", "off");
    searchInput.setAttribute("aria-label", "جستجو در اکوسیستم XLAND");

    if (resultBox) {
        resultBox.setAttribute("aria-live", "polite");
    }

    if (noResultBox) {
        noResultBox.setAttribute("aria-live", "polite");
    }

    /* =====================================================
       XLAND DESTINATIONS DATABASE
    ===================================================== */

    const destinations = [

        {
            keywords: [
                "game",
                "games",
                "xland game",
                "بازی",
                "بازی ها",
                "بازی‌ها",
                "بازی های xland",
                "بازی‌های xland"
            ],
            icon: "🎮",
            title: "Xland Game",
            description: "بازی اصلی Xland با دنیایی اختصاصی و تجربه‌ای متفاوت برای بازیکنان.",
            link: "xland.html"
        },

        {
            keywords: [
                "endless",
                "endless road",
                "road horror",
                "horror",
                "ترس",
                "ترسناک",
                "جاده",
                "جاده ترسناک",
                "بازی ترسناک"
            ],
            icon: "👻",
            title: "Endless Road Horror 3D",
            description: "یک بازی ترسناک سه‌بعدی با جاده‌ای بی‌پایان و اتفاقات غیرمنتظره.",
            link: "endless.html"
        },

        {
            keywords: [
                "script",
                "xland script",
                "developer",
                "developers",
                "dev",
                "programming",
                "coding",
                "کدنویسی",
                "برنامه نویسی",
                "برنامه‌نویسی",
                "توسعه دهنده",
                "توسعه‌دهنده"
            ],
            icon: "📜",
            title: "Xland Script",
            description: "مرکز توسعه‌دهندگان Xland برای اسکریپت‌ها، ابزارها و منابع برنامه‌نویسی.",
            link: "xland-script.html"
        },

        {
            keywords: [
                "api",
                "apis",
                "xland api",
                "رابط برنامه نویسی",
                "رابط برنامه‌نویسی"
            ],
            icon: "🌍",
            title: "Xland API",
            description: "زیرساخت API برای اتصال پروژه‌ها و سرویس‌های مختلف Xland.",
            link: "api.html"
        },

        {
            keywords: [
                "news",
                "xland news",
                "اخبار",
                "خبر",
                "اخبار xland"
            ],
            icon: "📰",
            title: "Xland News",
            description: "آخرین اخبار، تغییرات و اتفاقات مربوط به اکوسیستم Xland.",
            link: "news.html"
        },

        {
            keywords: [
                "support",
                "help",
                "problem",
                "ticket",
                "پشتیبانی",
                "کمک",
                "مشکل",
                "تیکت"
            ],
            icon: "🛠️",
            title: "Xland Support",
            description: "مرکز پشتیبانی Xland برای دریافت راهنمایی و ارسال تیکت.",
            link: "support.html"
        },

        {
            keywords: [
                "map",
                "xland map",
                "minecraft map",
                "مپ",
                "نقشه",
                "مپ xland",
                "ماینکرفت"
            ],
            icon: "🗺️",
            title: "Xland Map",
            description: "صفحه دانلود و اطلاعات مربوط به مپ Xland.",
            link: "xland-map.html"
        },

        {
            keywords: [
                "video",
                "videos",
                "xland videos",
                "ویدیو",
                "ویدئو",
                "فیلم"
            ],
            icon: "🎬",
            title: "Xland Videos",
            description: "ویدیوها و محتوای ویدیویی Xland.",
            link: "videos.html"
        },

        {
            keywords: [
                "wild horizon",
                "wild",
                "horizon",
                "open world",
                "جهان باز",
                "دنیای باز"
            ],
            icon: "🌄",
            title: "Wild Horizon Game",
            description: "پروژه بازی Wild Horizon در اکوسیستم Xland.",
            link: "open-world-game.html"
        },

        {
            keywords: [
                "about",
                "who are you",
                "who is xland",
                "درباره",
                "درباره ما",
                "xland چیست"
            ],
            icon: "ℹ️",
            title: "About Xland",
            description: "با Xland، پروژه‌ها و مسیر شکل‌گیری این اکوسیستم بیشتر آشنا شوید.",
            link: "about.html"
        },

        {
            keywords: [
                "rules",
                "rule",
                "قوانین",
                "قانون"
            ],
            icon: "📋",
            title: "Xland Rules",
            description: "قوانین و مقررات Xland Hub.",
            link: "rules.html"
        },

        {
            keywords: [
                "ai",
                "xland ai",
                "copilot",
                "هوش مصنوعی",
                "هوش مصنوعی xland",
                "دستیار هوشمند"
            ],
            icon: "🤖",
            title: "Xland AI",
            description: "ورود به Xland AI برای استفاده از دستیار هوش مصنوعی Xland.",
            link: "https://xland-ai-web.onrender.com/"
        }

    ];

    /* =====================================================
       TEXT NORMALIZATION
    ===================================================== */

    function normalizeText(value) {

        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .replace(/[ًٌٍَُِّْ]/g, "")
            .replace(/[^\p{L}\p{N}\s-]/gu, " ")
            .replace(/\s+/g, " ");

    }

    /* =====================================================
       TOKENIZER
    ===================================================== */

    function tokenize(value) {

        return normalizeText(value)
            .split(/\s+/)
            .filter(word => word.length > 1);

    }

    /* =====================================================
       DESTINATION SCORING
    ===================================================== */

    function calculateScore(query, destination) {

        const normalizedQuery = normalizeText(query);
        const queryWords = new Set(tokenize(query));

        let score = 0;

        for (const keyword of destination.keywords) {

            const normalizedKeyword = normalizeText(keyword);
            const keywordWords = tokenize(keyword);

            if (!normalizedKeyword) continue;

            /* Exact phrase */

            if (normalizedQuery === normalizedKeyword) {
                score = Math.max(score, 100);
                continue;
            }

            /* Complete phrase inside query */

            if (
                normalizedKeyword.length >= 3 &&
                normalizedQuery.includes(normalizedKeyword)
            ) {
                score = Math.max(
                    score,
                    normalizedKeyword.split(" ").length > 1 ? 80 : 65
                );

                continue;
            }

            /* Word matching */

            let matchedWords = 0;

            for (const word of keywordWords) {

                if (queryWords.has(word)) {
                    matchedWords++;
                }

            }

            if (matchedWords > 0) {

                const matchRatio = matchedWords / keywordWords.length;

                const currentScore =
                    matchedWords * 12 +
                    matchRatio * 15;

                score = Math.max(score, currentScore);

            }

        }

        return score;

    }

    /* =====================================================
       FIND BEST DESTINATION
    ===================================================== */

    function findDestination(query) {

        const normalizedQuery = normalizeText(query);

        if (!normalizedQuery) {
            return null;
        }

        let bestDestination = null;
        let bestScore = 0;

        for (const destination of destinations) {

            const score = calculateScore(
                normalizedQuery,
                destination
            );

            if (score > bestScore) {

                bestScore = score;
                bestDestination = destination;

            }

        }

        /* Avoid weak matches */

        if (bestScore < 12) {
            return null;
        }

        return bestDestination;

    }

    /* =====================================================
       HIDE RESULTS
    ===================================================== */

    function hideResults() {

        resultBox?.classList.remove("show");
        noResultBox?.classList.remove("show");

    }

    /* =====================================================
       SHOW DESTINATION
    ===================================================== */

    function showResult(destination) {

        if (!destination) {

            resultBox?.classList.remove("show");
            noResultBox?.classList.add("show");

            return;

        }

        noResultBox?.classList.remove("show");

        if (
            !resultBox ||
            !resultIcon ||
            !resultTitle ||
            !resultDescription ||
            !resultLink
        ) {
            console.warn("XLAND NEXUS AI: Result elements are incomplete.");
            return;
        }

        resultIcon.textContent = destination.icon;
        resultTitle.textContent = destination.title;
        resultDescription.textContent = destination.description;
        resultLink.href = destination.link;

        /* Restart animation */

        resultBox.classList.remove("show");

        void resultBox.offsetWidth;

        resultBox.classList.add("show");

    }

    /* =====================================================
       SEARCH ENGINE
    ===================================================== */

    function performSearch() {

        const query = searchInput.value.trim();

        if (!query) {

            hideResults();
            searchInput.focus();

            return;

        }

        const destination = findDestination(query);

        showResult(destination);

    }

    /* =====================================================
       SEARCH BUTTON
    ===================================================== */

    searchButton.addEventListener("click", performSearch);

    /* =====================================================
       ENTER KEY
    ===================================================== */

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            performSearch();

        }

        if (event.key === "Escape") {

            hideResults();
            searchInput.value = "";

        }

    });

    /* =====================================================
       LIVE INPUT RESET
    ===================================================== */

    searchInput.addEventListener("input", () => {

        if (!searchInput.value.trim()) {
            hideResults();
        }

    });

    /* =====================================================
       QUICK SUGGESTIONS
    ===================================================== */

    suggestions.forEach(button => {

        button.addEventListener("click", () => {

            const query =
                button.dataset.query ||
                button.textContent ||
                "";

            searchInput.value = query.trim();

            performSearch();

            searchInput.focus();

        });

    });

    /* =====================================================
       INITIAL STATE
    ===================================================== */

    hideResults();

    console.log("XLAND NEXUS AI 6.0 initialized successfully.");

});
