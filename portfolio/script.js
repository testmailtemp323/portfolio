const appData = window.portfolioData || {};

const renderNav = () => {
  const nav = document.getElementById("main-nav");
  nav.innerHTML = `
    <div class="left">Portfolio</div>
    <div class="right">
      <ul>
        ${appData.navLinks
          .map(
            (item) => `
            <li><a href="${item.href}">${item.label}</a></li>
          `
          )
          .join("")}
      </ul>
    </div>
  `;
};

const renderHero = () => {
  const hero = document.getElementById("hero-content");
  const heroData = appData.hero || {};

  hero.innerHTML = `
    <p>${heroData.greeting || "Hello,"}</p>
    <h2>My name is <span class="highlight">${heroData.name || "Portfolio"}</span></h2>
    <h2>${heroData.title || "I'm a frontend developer"}</h2>
    <span id="element"></span>
  `;

  if (window.Typed) {
    new Typed("#element", {
      strings: heroData.roles || ["Web Developer"],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      showCursor: false,
    });
  } else {
    const element = document.getElementById("element");
    if (element) {
      element.textContent = heroData.roles?.[0] || "Web Developer";
    }
  }
};

const renderAbout = () => {
  const container = document.getElementById("about-content");
  container.innerHTML = `
    <h2 class="side-heading">Profile Summary :</h2>
    <div class="summary">
      <div class="left-summary">
        <img src="${appData.profile.image}" alt="Profile" />
      </div>
      <div class="right-summary">
        <p>${appData.profile.summary}</p>
      </div>
    </div>
  `;
};

const renderEducation = () => {
  const container = document.getElementById("education-content");
  container.innerHTML = `
    <div class="education">
      <div class="edu">
        ${appData.education
          .map(
            (item) => `
              <div class="edu-card">
                <h2>${item.title}</h2>
                <p>${item.place}</p>
                <p>${item.value}</p>
                <p>${item.year}</p>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
  `;
};

const renderProjects = () => {
  const container = document.getElementById("projects-content");
  container.innerHTML = `
    <div class="project-cards">
      ${appData.projects
        .map(
          (project) => `
            <div class="project-card">
              <div class="project-card-right">
                <img src="${project.image}" alt="${project.alt}" />
              </div>
              <div class="project-card-left">
                <h2 class="side-heading">${project.title}</h2>
                <p>${project.description}</p>
                <br />
                <p><b>Technologies used:</b> ${project.tech}</p>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
};

const renderSkills = () => {
  const container = document.getElementById("skills-content");
  container.innerHTML = `
    <div class="skills-certifications">
      <div class="skills">
        <h3 class="side-heading">Skills</h3>
        ${appData.skills
          .map(
            (skill) => `
              <div class="skill">
                <p>${skill.name}</p>
                <div class="progress-container">
                  <div class="progress-bar">
                    <div class="progress" data-progress="${skill.progress}"></div>
                  </div>
                  <span class="percentage">${skill.progress}%</span>
                </div>
              </div>
            `
          )
          .join("")}
      </div>

      <div class="certifications">
        <h3 class="side-heading">Certifications</h3>
        <div class="certification-list">
          ${appData.certifications
            .map(
              (cert) => `
                <div class="cert-card">
                  <p>${cert.name}</p>
                  <a href="${cert.link}" class="cert-link" target="_blank">View Certificate</a>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  const progressBars = document.querySelectorAll(".progress");
  const animateProgress = (entries) => {
    entries.forEach((entry) => {
      const progress = entry.target;
      if (entry.isIntersecting) {
        progress.style.width = `${progress.getAttribute("data-progress")}%`;
      } else {
        progress.style.width = "0%";
      }
    });
  };

  const observer = new IntersectionObserver(animateProgress, {
    threshold: 0.5,
  });

  progressBars.forEach((progressBar) => {
    observer.observe(progressBar);
  });
};

const renderSocialLinks = () => {
  const container = document.getElementById("social-links");
  container.innerHTML = appData.socialLinks
    .map(
      (link) => `
        <a href="${link.href}" class="social-link ${link.className}">
          <i class="${link.icon}"></i>
        </a>
      `
    )
    .join("");
};

const initPortfolio = () => {
  if (!appData || Object.keys(appData).length === 0) {
    console.warn("Portfolio data is not available.");
    return;
  }

  renderNav();
  renderHero();
  renderAbout();
  renderEducation();
  renderProjects();
  renderSkills();
  renderSocialLinks();

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name === "" || email === "" || subject === "" || message === "") {
        alert("Please fill in all fields.");
        return;
      }

      if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      alert("Message sent successfully!");
      this.reset();
    });
  }
};

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

initPortfolio();
