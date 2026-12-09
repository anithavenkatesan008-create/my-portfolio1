
/* ==============================
   MOBILE NAVIGATION
============================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


/* ==============================
   CONTACT FORM - MYSQL DATABASE
============================== */

const API_BASE_URL = "https://portfolio1-dsyl.onrender.com";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    formStatus.textContent = "Please wait, sending your message...";

    const formData = new FormData(contactForm);

    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject") || "",
        message: formData.get("message")
    };

    try {

        const response = await fetch(`${API_BASE_URL}/api/contact`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to send message");
        }

        formStatus.textContent = "Message sent successfully!";

        contactForm.reset();

    } catch (error) {

        console.error("Contact Form Error:", error);

        formStatus.textContent =
            "Unable to send message. Please try again.";

    } finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Message →";

    }

});


/* ==============================
   PROJECTS FROM MYSQL DATABASE
============================== */

// Deployed Flask backend URL

const projectsContainer = document.getElementById("projectsContainer");
const projectModal = document.getElementById("projectModal");


/* ==============================
   LOAD ALL PROJECTS
============================== */

async function loadProjects() {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/projects`
        );

        if (!response.ok) {
            throw new Error("Unable to load projects");
        }

        const projects = await response.json();

        projectsContainer.replaceChildren();

        if (projects.length === 0) {

            projectsContainer.textContent = "No projects available.";

            return;
        }

        projects.forEach(project => {

            const card = document.createElement("div");
            card.className = "project-card";

            const number = document.createElement("div");
            number.className = "project-number";
            number.textContent = String(project.project_id).padStart(2, "0");

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const tags = document.createElement("div");
            tags.className = "project-tags";

            (project.technologies || "")
                .split(",")
                .filter(Boolean)
                .forEach(technology => {

                    const tag = document.createElement("span");
                    tag.textContent = technology.trim();

                    tags.appendChild(tag);

                });

            const button = document.createElement("button");
            button.className = "project-view-btn";
            button.textContent = "View Details";

            button.addEventListener("click", function () {

                showProjectDetails(project.project_id);

            });

            card.append(
                number,
                title,
                description,
                tags,
                button
            );

            projectsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Project Loading Error:", error);

        projectsContainer.textContent =
            "Unable to load projects. Please check the backend connection.";

    }

}


/* ==============================
   LOAD INDIVIDUAL PROJECT DETAILS
============================== */

async function showProjectDetails(projectId) {

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/projects/${projectId}`
        );

        if (!response.ok) {
            throw new Error("Unable to load project details");
        }

        const project = await response.json();

        document.getElementById("modalTitle").textContent =
            project.title;

        document.getElementById("modalDescription").textContent =
            project.description;

        const technologies =
            document.getElementById("modalTechnologies");

        technologies.replaceChildren();

        (project.technologies || "")
            .split(",")
            .filter(Boolean)
            .forEach(technology => {

                const tag = document.createElement("span");
                tag.textContent = technology.trim();

                technologies.appendChild(tag);

            });

        const links = document.getElementById("modalLinks");

        links.replaceChildren();

        if (project.github_link) {

            const github = document.createElement("a");

            github.href = project.github_link;
            github.textContent = "GitHub";
            github.target = "_blank";
            github.rel = "noopener noreferrer";

            links.appendChild(github);

        }

        if (project.demo_link) {

            const demo = document.createElement("a");

            demo.href = project.demo_link;
            demo.textContent = "Live Demo";
            demo.target = "_blank";
            demo.rel = "noopener noreferrer";

            links.appendChild(demo);

        }

        projectModal.style.display = "flex";

    } catch (error) {

        console.error("Project Details Error:", error);

        alert("Unable to load project details.");

    }

}


/* ==============================
   CLOSE PROJECT POPUP
============================== */

document.getElementById("closeProjectModal")
    .addEventListener("click", function () {

        projectModal.style.display = "none";

    });

projectModal.addEventListener("click", function (event) {

    if (event.target === projectModal) {

        projectModal.style.display = "none";

    }

});


/* ==============================
   START LOADING PROJECTS
============================== */

loadProjects();
