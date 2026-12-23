/* ===========================================
   PORTFOLIO v1.1
   Dilini Nisansala
=========================================== */

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initSmoothScroll();
    initScrollSpy();
    initRevealAnimation();
    initBackToTop();
    initModal();
});

/* ===========================================
   MOBILE MENU
=========================================== */

function initMobileMenu() {
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (!menuBtn || !navLinks) return;

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

/* ===========================================
   SMOOTH SCROLL
=========================================== */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const selector = this.getAttribute("href");
            if (!selector || selector === "#") return;

            const target = document.querySelector(selector);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

/* ===========================================
   ACTIVE NAVIGATION
=========================================== */

function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (!sections.length || !navLinks.length) return;

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`
            );
        });
    }, { passive: true });
}

/* ===========================================
   SCROLL REVEAL
=========================================== */

function initRevealAnimation() {
    const revealElements = document.querySelectorAll(
        ".hero, .about, .projects, .products, .articles, .youtube, .contact"
    );

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(item => item.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(item => {
        item.classList.add("hidden");
        observer.observe(item);
    });
}

/* ===========================================
   BACK TO TOP BUTTON
=========================================== */

function initBackToTop() {
    const button = document.createElement("button");

    button.type = "button";
    button.innerHTML = "↑";
    button.className = "back-to-top";
    button.setAttribute("aria-label", "Back to top");

    document.body.appendChild(button);

    window.addEventListener("scroll", () => {
        button.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ===========================================
   MODAL + EMAILJS
=========================================== */

function initModal() {
    const modal = document.getElementById("contactModal");
    const openBtn = document.getElementById("openModal");
    const closeBtn = document.getElementById("closeBtn");
    const closeIcon = document.querySelector(".close");
    const contactForm = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    if (!modal || !openBtn || !closeBtn || !closeIcon) {
        console.error("Modal elements not found.");
        return;
    }

    openBtn.addEventListener("click", e => {
        e.preventDefault();
        modal.classList.add("show");
        document.body.style.overflow = "hidden";
    });

    function closeModal() {
        modal.classList.remove("show");
        document.body.style.overflow = "auto";
    }

    closeBtn.addEventListener("click", closeModal);
    closeIcon.addEventListener("click", closeModal);

    modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    if (contactForm) {
        contactForm.addEventListener("submit", e => {
            e.preventDefault();

            if (typeof emailjs === "undefined") {
                alert("The contact service is unavailable. Please try again later.");
                return;
            }

            const serviceID = "service_q196zrh";
            const templateID = "template_8svl9ak";

            emailjs.sendForm(serviceID, templateID, contactForm)
                .then(() => {
                    if (successMessage) successMessage.style.display = "block";
                    contactForm.reset();

                    setTimeout(() => {
                        if (successMessage) successMessage.style.display = "none";
                        closeModal();
                    }, 3000);
                })
                .catch(error => {
                    console.error("EmailJS Error:", error);
                    alert("Message could not be sent. Please try again.");
                });
        });
    }
}
