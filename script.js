/* =========================================================
   Atalemwa Sam — Portfolio
   Vanilla JavaScript only
   ========================================================= */

// ---------- Theme toggle ----------
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (themeToggle) {
        const isDark = theme === "dark";
        themeToggle.setAttribute("aria-pressed", String(isDark));

        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀️" : "🌙";
        }
    }
}

applyTheme(initialTheme);

themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
});

// ---------- Contact form: opens email app ----------
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const portfolioEmail = "atalemwasam22@gmail.com";

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.elements["name"].value.trim();
    const email = contactForm.elements["email"].value.trim();
    const message = contactForm.elements["message"].value.trim();

    if (!name || !email || !message) {
        if (formStatus) {
            formStatus.textContent = "Please fill in all fields.";
        }
        return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    if (formStatus) {
        formStatus.textContent = "Opening your email app...";
    }

    window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
});

// ---------- Footer year ----------
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}