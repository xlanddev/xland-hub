
/* ==========================================
   XLAND NEWS 7.0 - PREMIUM INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const article = document.querySelector(".article-container");
    const hero = document.querySelector(".article-hero");

    if (!article) return;

    /* ======================================
       READING PROGRESS BAR
    ====================================== */

    const progress = document.createElement("div");
    progress.className = "news-progress";
    progress.setAttribute("aria-hidden", "true");

    body.appendChild(progress);

    function updateProgress() {

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const current =
            window.scrollY;

        const percentage =
            scrollable > 0
                ? Math.min(100, (current / scrollable) * 100)
                : 0;

        progress.style.width = percentage + "%";
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    window.addEventListener("resize", updateProgress);

    updateProgress();


    /* ======================================
       AUTOMATIC TABLE OF CONTENTS
    ====================================== */

    const headings = Array.from(
        article.querySelectorAll("h2")
    );

    if (headings.length > 1) {

        const toc = document.createElement("details");

        toc.className = "news-toc";
        toc.open = true;

        const summary = document.createElement("summary");
        summary.textContent = "📚 Explore This Article";

        const list = document.createElement("ul");

        const tocLinks = [];

        headings.forEach((heading, index) => {

            if (!heading.id) {
                heading.id = "news-section-" + (index + 1);
            }

            const item = document.createElement("li");
            const link = document.createElement("a");

            link.href = "#" + heading.id;

            link.textContent =
                heading.textContent.trim();

            link.addEventListener("click", () => {

                tocLinks.forEach(a => {
                    a.classList.remove("active");
                });

                link.classList.add("active");

            });

            item.appendChild(link);
            list.appendChild(item);

            tocLinks.push(link);

        });

        toc.appendChild(summary);
        toc.appendChild(list);

        const firstHeading = headings[0];

        article.insertBefore(toc, firstHeading);

        /* Active section tracking */

        if ("IntersectionObserver" in window) {

            const headingObserver = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            const activeIndex =
                                headings.indexOf(entry.target);

                            tocLinks.forEach((link, index) => {

                                link.classList.toggle(
                                    "active",
                                    index === activeIndex
                                );

                            });

                        }

                    });

                },
                {
                    rootMargin: "-15% 0px -70% 0px"
                }
            );

            headings.forEach(heading => {
                headingObserver.observe(heading);
            });

        }

    }


    /* ======================================
       REVEAL ANIMATIONS
    ====================================== */

    const revealElements = article.querySelectorAll(
        ".info-box, .quote-box, .gallery-grid, .article-container > h2"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !reducedMotion &&
        "IntersectionObserver" in window
    ) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("news-visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(element => {

            element.classList.add("news-reveal");

            revealObserver.observe(element);

        });

    }


    /* ======================================
       FLOATING NEWS TOOLS
    ====================================== */

    const tools = document.createElement("div");

    tools.className = "news-tools";

    tools.innerHTML = `
        <button type="button"
                class="news-share"
                title="Share Article"
                aria-label="Share Article">
            ↗
        </button>

        <button type="button"
                class="news-copy"
                title="Copy Article Link"
                aria-label="Copy Article Link">
            🔗
        </button>

        <button type="button"
                class="news-top"
                title="Back to Top"
                aria-label="Back to Top">
            ↑
        </button>
    `;

    body.appendChild(tools);


    /* ======================================
       BACK TO TOP
    ====================================== */

    const topButton = tools.querySelector(".news-top");

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });


    /* ======================================
       SHARE ARTICLE
    ====================================== */

    const shareButton = tools.querySelector(".news-share");

    shareButton.addEventListener("click", async () => {

        const shareData = {
            title: document.title,
            text: hero
                ? hero.querySelector("h1")?.textContent.trim()
                : document.title,
            url: window.location.href
        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(
                    window.location.href
                );

                shareButton.textContent = "✓";

                setTimeout(() => {
                    shareButton.textContent = "↗";
                }, 1600);

            } else {

                window.prompt(
                    "Copy article link:",
                    window.location.href
                );

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error("Share error:", error);
            }

        }

    });


    /* ======================================
       COPY ARTICLE URL
    ====================================== */

    const copyButton = tools.querySelector(".news-copy");

    copyButton.addEventListener("click", async () => {

        try {

            if (!navigator.clipboard) {
                window.prompt(
                    "Copy article link:",
                    window.location.href
                );
                return;
            }

            await navigator.clipboard.writeText(
                window.location.href
            );

            copyButton.textContent = "✓";

            setTimeout(() => {
                copyButton.textContent = "🔗";
            }, 1600);

        } catch (error) {

            console.error("Copy error:", error);

            window.prompt(
                "Copy article link:",
                window.location.href
            );

        }

    });


    /* ======================================
       HERO IMAGE ACCESSIBILITY
    ====================================== */

    if (hero) {

        const image = hero.querySelector("img");

        if (image && !image.alt) {
            image.alt = document.title;
        }

    }


    /* ======================================
       INITIALIZATION
    ====================================== */

    console.log(
        "XLAND NEWS 7.0 Premium System Initialized"
    );

});
