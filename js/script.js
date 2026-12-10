
const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (greeting) {
    if (hour < 12) {
        greeting.textContent = "Good Morning!";
    } else if (hour < 17) {
        greeting.textContent = "Good Afternoon!";
    } else {
        greeting.textContent = "Good Evening!";
    }
}

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


const skills = [
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "SQL"
];

const skillsContainer = document.getElementById("skillsContainer");

if (skillsContainer) {
    skills.forEach(function (skill) {
        const skillCard = document.createElement("div");

        skillCard.className = "skill-card";
        skillCard.textContent = skill;

        skillsContainer.appendChild(skillCard);
    });
}

const projects = [
    {
        title: "Personal Portfolio",
        category: "Web",
        description: "A responsive personal portfolio built using HTML, CSS and JavaScript.",
        image: "images/project1.jpg",
        link: "https://swetha-pydi-12-1.github.io/N230284/"
    },
    {
        title: "Java Mini Project",
        category: "Java",
        image: "images/project2.png",
        description: "Java Swing-based Labour Management System for worker registration,occupation-based search, availability tracking, and file-based data storage.",
        link: "https://github.com/swetha-pydi-12-1/Java-Mini-Project"
    },
    {
        title: "GEM Procurement",
        category: "AI,Frontend and Backend",
        description: "AI powered Integrated Bid Compliance Platform for Gem Procurement ",
        image: "images/project3.jpg",
        link: "https://pramaan-snowy.vercel.app/"
    }
];

const projectsContainer = document.getElementById("projectsContainer");

function displayProjects(category = "All") {
    if (!projectsContainer) return;

    projectsContainer.innerHTML = "";

    const filteredProjects = projects.filter(function (project) {
        return category === "All" || project.category === category;
    });

    filteredProjects.forEach(function (project) {
        const card = document.createElement("article");

        card.className = "project-card";

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank"
                   rel="noopener noreferrer" class="project-link">
                   View Project
                </a>
            </div>
        `;

        projectsContainer.appendChild(card);
    });
}

displayProjects();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProjects(button.dataset.filter);
    });
});

if (projectsContainer) {
    projectsContainer.addEventListener("click", function (event) {
        const link = event.target.closest(".project-link");

        if (link) {
            const confirmed = confirm("Do you want to open this project?");

            if (!confirmed) {
                event.preventDefault();
            }
        }
    });
}

const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (contactForm && formMsg) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("msg").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 3) {
            formMsg.textContent = "Name must contain at least 3 characters.";
        } else if (!emailPattern.test(email)) {
            formMsg.textContent = "Please enter a valid email address.";
        } else if (message.length < 10) {
            formMsg.textContent = "Message must contain at least 10 characters.";
        } else {
            formMsg.textContent = "Your details are valid! Thank you for contacting me.";
            contactForm.reset();
        }
    });
}

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
alert("welcome to my Pertfolio")