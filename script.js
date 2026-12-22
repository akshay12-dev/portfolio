/* =========================================
   TYPING ANIMATION
========================================= */

const words = [
    "Python Developer",
    "Web Developer",
    "Software Tester",
    "Automation Enthusiast",
    "M.Sc. Computer Science Student"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent = currentWord.substring(0, charIndex++);
    } else {

        typingElement.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentWord.length + 1) {

        speed = 1800;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex++;

        if (wordIndex === words.length) {

            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* =========================================
   MOBILE MENU TOGGLE
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinksEl = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinksEl.classList.toggle("show-menu");

});

navLinksEl.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinksEl.classList.remove("show-menu");

    });

});


/* =========================================
   DARK MODE
========================================= */

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});


if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}


/* =========================================
   SCROLL TO TOP
========================================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");
        }

    });

});


/* =========================================
   SCROLL REVEAL
========================================= */

function revealOnScroll(){

    const trigger = window.innerHeight * 0.85;

    document.querySelectorAll(
    ".section,.project-card,.skill-card,.timeline-item"
    ).forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================================
   BUTTON ANIMATION
========================================= */

function bindButtonAnimations(){

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

}

bindButtonAnimations();


/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log("Welcome to Akshay Chaubey's Portfolio 🚀");

/* =========================================
   GITHUB PROJECTS (auto-fetched)
========================================= */

const GITHUB_USER = "akshay12-dev";
const HIDDEN_REPOS = ["portfolio"];
const projectsGrid = document.getElementById("projectsGrid");
const filterButtonsContainer = document.getElementById("filterButtons");

function escapeHTML(value){

    return String(value).replace(/[&<>"']/g, char=>({

        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"

    })[char]);

}

function projectCardHTML(repo){

    const language = repo.language || "Other";
    const description = repo.description
        ? escapeHTML(repo.description)
        : "No description provided for this repository.";
    const stars = repo.stargazers_count > 0
        ? `<span>★ ${repo.stargazers_count}</span>` : "";
    const homepage = repo.homepage && repo.homepage.trim()
        ? `<a href="${escapeHTML(repo.homepage.trim())}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Live Demo</a>`
        : "";

    return `
    <div class="project-card" data-language="${escapeHTML(language)}" tabindex="0" role="button" aria-label="${escapeHTML(repo.name)} — tap to flip for details">
        <div class="project-card-inner">
            <div class="project-front">
                <h3>${escapeHTML(repo.name)}</h3>
                <div class="tech">
                    <span>${escapeHTML(language)}</span>
                    ${stars}
                </div>
            </div>
            <div class="project-back">
                <p>${description}</p>
                <div class="project-links">
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn">GitHub</a>
                    ${homepage}
                </div>
            </div>
        </div>
    </div>`;

}

function bindProjectFlipCards(){

    document.querySelectorAll(".project-card").forEach(card=>{

        card.addEventListener("click", (e)=>{

            if(e.target.closest("a")) return;

            card.classList.toggle("flipped");

        });

        card.addEventListener("keydown", (e)=>{

            if(e.target.closest("a")) return;

            if(e.key === "Enter" || e.key === " "){

                e.preventDefault();
                card.classList.toggle("flipped");

            }

        });

    });

}

function applyFilter(filter){

    document.querySelectorAll(".project-card").forEach(card=>{

        const show = filter === "all" || card.dataset.language === filter;

        card.style.display = show ? "block" : "none";

    });

}

function buildFilterButtons(repos){

    const languages = [...new Set(
        repos.map(repo => repo.language).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    languages.forEach(language => {

        const button = document.createElement("button");

        button.className = "filter-btn";
        button.dataset.filter = language;
        button.textContent = language;

        filterButtonsContainer.appendChild(button);

    });

    filterButtonsContainer.querySelectorAll(".filter-btn").forEach(button=>{

        button.addEventListener("click",()=>{

            const active = filterButtonsContainer.querySelector(".filter-btn.active");

            if(active) active.classList.remove("active");

            button.classList.add("active");

            applyFilter(button.dataset.filter);

        });

    });

}

async function loadGitHubProjects(){

    try{

        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`
        );

        if(!response.ok){

            throw new Error("GitHub API returned " + response.status);
        }

        const repos = (await response.json())
            .filter(repo => !repo.fork && !HIDDEN_REPOS.includes(repo.name.toLowerCase()))
            .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

        if(repos.length === 0){

            projectsGrid.innerHTML =
                '<p class="projects-status">No public repositories found.</p>';
            return;
        }

        projectsGrid.innerHTML = repos.map(projectCardHTML).join("");

        buildFilterButtons(repos);
        bindProjectFlipCards();
        bindButtonAnimations();
        revealOnScroll();

    }catch(error){

        console.error("Failed to load GitHub projects:", error);

        projectsGrid.innerHTML =
            '<p class="projects-status">Could not load projects from GitHub. ' +
            '<a href="https://github.com/' + GITHUB_USER + '" target="_blank" ' +
            'rel="noopener noreferrer">View repositories on GitHub</a>.</p>';

    }

}

loadGitHubProjects();

/* ==========================
CONTACT FORM
========================== */

const form=document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});

/* =======================
LOADER
======================= */

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},500);

},1200);

});

/* =======================
AUTO YEAR
======================= */

document.querySelector("footer p:last-child").innerHTML=

"© "+new Date().getFullYear()+" Akshay Chaubey. All Rights Reserved.";
