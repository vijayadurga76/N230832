
// 1. Dynamic greeting
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (greeting) {
    if (hour < 12) {
        greeting.textContent = "Good morning!";
    } else if (hour < 17) {
        greeting.textContent = "Good afternoon!";
    } else {
        greeting.textContent = "Good evening!";
    }
}

// Profile image fallback
const profileImage = document.getElementById("profile-image");
const imagePlaceholder = document.querySelector(".image-placeholder");

if (profileImage && imagePlaceholder) {
    profileImage.addEventListener("error", () => {
        profileImage.style.display = "none";
        imagePlaceholder.style.display = "flex";
    });

    if (profileImage.complete && profileImage.naturalWidth === 0) {
        profileImage.style.display = "none";
        imagePlaceholder.style.display = "flex";
    }
}

// 2. Dynamic footer year
const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// 3. Dark and light theme toggle
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.textContent = "☀";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const isDark = document.body.classList.contains("dark-theme");

        themeToggle.textContent = isDark ? "☀" : "☾";
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
}

// 4. Generate skills using an array and loop
const skills = [
    { name: "HTML", level: "Learning and practising web page structure." },
    { name: "CSS", level: "Learning layouts and responsive styling." },
    { name: "Python", level: "Practising programming fundamentals." },
    { name: "Java", level: "Building object-oriented programming knowledge." },
    { name: "C", level: "Practising problem-solving fundamentals." },
    { name: "SQL", level: "Learning database queries and management." },
    { name: "Git & GitHub", level: "Practising version control and collaboration." }
];

const skillsContainer = document.getElementById("skills-container");

if (skillsContainer) {
    skills.forEach((skill) => {
        const card = document.createElement("article");
        card.className = "skill-card";

        const title = document.createElement("h3");
        title.textContent = skill.name;

        const description = document.createElement("p");
        description.textContent = skill.level;

        card.append(title, description);
        skillsContainer.appendChild(card);
    });
}

// 5. Generate project cards
const projects = [
    {
        title: "Innovexia",
        category: "hackathon",
        description: "An AI-powered bid compliance verification platform developed for Smart India Hackathon 2026, Problem Statement 26100.",
        image: "images/innovexia.svg",
        alt: "Illustration representing the Innovexia bid verification platform.",
        link: "https://pramaan-snowy.vercel.app/",
        linkText: "View Project"
    },
    {
        title: "Sahaya",
        category: "hackathon",
        description: "A project currently in development for the Godavari Pushkaralu Hackathon.",
        image: "images/sahaya.svg",
        alt: "Illustration representing the Sahaya assistance project.",
        link: "",
        linkText: "In Development"
    },
    {
        title: "Personal Portfolio",
        category: "web",
        description: "A personal website showcasing my education, technical skills, projects and learning journey.",
        image: "images/portfolio.svg",
        alt: "Illustration representing a personal portfolio website.",
        link: "https://github.com/vijayadurga76/N230832",
        linkText: "View Repository"
    }
];

const projectsContainer = document.getElementById("projects-container");

if (projectsContainer) {
    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.alt;
        image.onerror = () => {
            image.style.display = "none";
        };

        const content = document.createElement("div");
        content.className = "project-card-content";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        content.append(title, description);
        card.append(image, content);

        if (project.link) {
            const link = document.createElement("a");
            link.href = project.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = project.linkText;

            link.addEventListener("click", (event) => {
                if (!confirm(`Would you like to open ${project.title}?`)) {
                    event.preventDefault();
                }
            });

            content.appendChild(link);
        } else {
            const status = document.createElement("p");
            status.textContent = project.linkText;
            content.appendChild(status);
        }

        projectsContainer.appendChild(card);
    });
}

// 6. Contact form validation
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const messageError = document.getElementById("message-error");
        const formStatus = document.getElementById("form-status");

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formStatus.textContent = "";

        let isValid = true;

        if (name.length < 3) {
            nameError.textContent = "Name must contain at least 3 characters.";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (message.length < 10) {
            messageError.textContent = "Message must contain at least 10 characters.";
            isValid = false;
        }

        if (!isValid) return;

        const subject = encodeURIComponent("Portfolio Contact Message");
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        formStatus.textContent = "Opening your email application...";

        window.location.href =
            `mailto:vijayadurgapanem76@gmail.com?subject=${subject}&body=${body}`;
    });
}

// 7. Back-to-top button
const backToTop = document.createElement("button");

backToTop.textContent = "↑";
backToTop.id = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.type = "button";

document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 300);
});

// 8. Welcome message once per browser tab
if (!sessionStorage.getItem("portfolio-visited")) {
    alert("Welcome to my portfolio! Thanks for visiting.");
    sessionStorage.setItem("portfolio-visited", "yes");
}
