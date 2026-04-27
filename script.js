const courses = [
  {
    name: "Business Analytics",
    semester: "Fall 2024",
    category: "Data Analysis",
    link: "https://example.com/business-analytics",
    skills: ["Excel", "Data Analysis", "Problem Solving"],
    description: "Learned to analyze business problems using data and derive actionable insights."
  },
  {
    name: "Supply Chain Management",
    semester: "Spring 2025",
    category: "Operations",
    link: "https://example.com/supply-chain",
    skills: ["Logistics", "Inventory Management", "Process Optimization"],
    description: "Developed understanding of supply chain processes and optimization strategies."
  },
  {
    name: "Management Information Systems",
    semester: "Fall 2023",
    category: "Information Systems",
    link: "https://example.com/mis",
    skills: ["System Thinking", "Data Management", "IT Strategy"],
    description: "Explored how information systems support business operations and decision-making."
  }
];

const projects = [
  {
    name: "Customer Behavior Analysis",
    shortDescription: "Analyzed customer data to identify purchasing patterns.",
    description:
      "Cleaned and analyzed transaction data using Excel and SQL to identify key customer segments and generate actionable business insights.",
    techStack: ["Excel", "SQL"],
    github: "https://github.com/yourusername/customer-analysis",
    demo: "https://yourwebsite.com/customer-analysis",
    status: "Completed"
  },
  {
    name: "Supply Chain Case Study",
    shortDescription: "Evaluated supply chain efficiency for a retail company.",
    description:
      "Analyzed supply chain bottlenecks and proposed solutions to improve inventory flow and reduce operational inefficiencies.",
    techStack: ["Excel", "PowerPoint"],
    github: "",
    demo: "",
    status: "Completed"
  },
  {
    name: "Data Dashboard Project",
    shortDescription: "Built a dashboard to visualize business performance.",
    description:
      "Designed an interactive dashboard using Power BI to track key metrics and support data-driven decision-making.",
    techStack: ["Power BI", "Data Visualization"],
    github: "",
    demo: "",
    status: "In Progress"
  }
];

const skills = {
  programming: ["Python", "SQL"],
  ai_ml: ["Basic Machine Learning", "Data Analysis"],
  web: ["HTML", "CSS", "JavaScript"],
  tools: ["Excel", "Power BI", "Tableau", "Git"]
};

function renderSkills() {
  const skillsContainer = document.getElementById("skills-container");
  if (!skillsContainer) return;

  const skillGroups = [
    { title: "Programming", items: skills.programming },
    { title: "AI / ML", items: skills.ai_ml },
    { title: "Web", items: skills.web },
    { title: "Tools", items: skills.tools }
  ];

  skillsContainer.innerHTML = skillGroups
    .map((group) => {
      const tags = group.items
        .map((item) => `<li class="skill-tag">${item}</li>`)
        .join("");

      return `
        <article class="content-card">
          <h3 class="skill-category-title">${group.title}</h3>
          <ul class="skill-list">
            ${tags}
          </ul>
        </article>
      `;
    })
    .join("");
}

function renderCourses() {
  const coursesContainer = document.getElementById("courses-container");
  if (!coursesContainer) return;

  coursesContainer.innerHTML = courses
    .map((course) => {
      const skillChips = course.skills
        .map((skill) => `<li class="card-chip">${skill}</li>`)
        .join("");

      const courseLink = course.link
        ? `<a href="${course.link}" class="card-link" target="_blank" rel="noopener noreferrer">Course Link</a>`
        : "";

      return `
        <article class="content-card">
          <h3 class="card-title">${course.name}</h3>
          <p class="card-meta">${course.semester} · ${course.category}</p>
          <p class="card-description">${course.description}</p>
          <ul class="card-chip-list">
            ${skillChips}
          </ul>
          <div class="card-links">
            ${courseLink}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderProjects() {
  const projectsContainer = document.getElementById("projects-container");
  if (!projectsContainer) return;

  projectsContainer.innerHTML = projects
    .map((project) => {
      const techChips = project.techStack
        .map((tech) => `<li class="card-chip">${tech}</li>`)
        .join("");

      const githubLink = project.github
        ? `<a href="${project.github}" class="card-link" target="_blank" rel="noopener noreferrer">GitHub</a>`
        : "";

      const demoLink = project.demo
        ? `<a href="${project.demo}" class="card-link" target="_blank" rel="noopener noreferrer">Demo</a>`
        : "";

      return `
        <article class="content-card">
          <h3 class="card-title">${project.name}</h3>
          <p class="card-meta">${project.shortDescription}</p>
          <span class="project-status">Status: ${project.status}</span>
          <p class="card-description">${project.description}</p>
          <ul class="card-chip-list">
            ${techChips}
          </ul>
          <div class="card-links">
            ${githubLink}
            ${demoLink}
          </div>
        </article>
      `;
    })
    .join("");
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("is-active");

    const targetId = link.getAttribute("href").replace("#", "");
    if (targetId === currentSectionId) {
      link.classList.add("is-active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

window.addEventListener("load", () => {
  renderSkills();
  renderCourses();
  renderProjects();
  updateActiveNav();
});