
// ==========================================
// 1. TIME-BASED GREETING
// ==========================================

const greetingElement = document.getElementById("greeting");

const hour = new Date().getHours();

let greeting;

if (hour < 12) {
    greeting = "Good Morning!";
}
else if (hour < 17) {
    greeting = "Good Afternoon!";
}
else {
    greeting = "Good Evening!";
}

greetingElement.textContent = greeting;


// ==========================================
// 2. AUTOMATIC FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ==========================================
// 3. DARK / LIGHT THEME
// ==========================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "Dark Mode";
    }
    else {
        themeBtn.textContent = "Light Mode";
    }

});


// ==========================================
// 4. SKILLS USING ARRAY AND LOOP
// ==========================================

const skills = [
    "Java",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "SQL",
    "Git"
];

const skillsContainer =
    document.getElementById("skillsContainer");

skills.forEach(function(skill) {

    const card = document.createElement("div");

    card.classList.add("skill-card");

    card.textContent = skill;

    skillsContainer.appendChild(card);

});


// ==========================================
// 5. PROJECTS USING ARRAY AND LOOP
// ==========================================

const projects = [

    {
        title: "Portfolio Website",
        category: "Web",
        description: "A personal website built using HTML, CSS and JavaScript.",
        image: "images/project1.png",
        link: "https://github.com/yourusername/portfolio"
    },

    {
        title: "Python Automation",
        category: "Python",
        description: "A Python project for automating repetitive tasks.",
        image: "images/project2.png",
        link: "https://github.com/yourusername/python-project"
    },

    {
        title: "Java Application",
        category: "Java",
        description: "A Java application demonstrating OOP and Swing.",
        image: "images/project3.png",
        link: "https://github.com/yourusername/java-project"
    }

];

const projectsContainer =
    document.getElementById("projectsContainer");


// Function to display projects

function displayProjects(category = "All") {

    projectsContainer.innerHTML = "";

    const filteredProjects = projects.filter(function(project) {

        return category === "All" ||
               project.category === category;

    });

    filteredProjects.forEach(function(project) {

        const card = document.createElement("article");

        card.classList.add("project-card");

        card.innerHTML = `
            <img src="${project.image}" alt="${project.title} screenshot">

            <div class="project-content">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.link}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="project-link"
                   data-project-link>
                    View Project →
                </a>

            </div>
        `;

        projectsContainer.appendChild(card);

    });

}

// Display all projects initially

displayProjects();


// ==========================================
// 6. PROJECT FILTER
// ==========================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        displayProjects(category);

    });

});


// ==========================================
// 7. CONTACT FORM VALIDATION
// ==========================================

const contactForm =
    document.getElementById("contactForm");

const formMsg =
    document.getElementById("formMsg");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("msg").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {

        formMsg.textContent =
            "Name must contain at least 3 characters.";

    }

    else if (!emailPattern.test(email)) {

        formMsg.textContent =
            "Please enter a valid email address.";

    }

    else if (message.length < 10) {

        formMsg.textContent =
            "Message must contain at least 10 characters.";

    }

    else {

        formMsg.textContent =
            "Thank you, " + name + "! Form validation successful.";

        contactForm.reset();

    }

});


// ==========================================
// 8. BACK TO TOP BUTTON
// ==========================================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    }

    else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// 9. CONFIRM BEFORE OPENING PROJECT LINKS
// ==========================================

projectsContainer.addEventListener("click", function(event) {

    const link = event.target.closest("[data-project-link]");

    if (link) {

        const answer = confirm(
            "Do you want to open this project?"
        );

        if (!answer) {
            event.preventDefault();
        }

    }

});


// ==========================================
// 10. WELCOME ALERT
// ==========================================

alert("Welcome to Pydi Swetha's Portfolio!");
alert("JavaScript connected successfully!");