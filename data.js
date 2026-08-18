const portfolioData = {
  navLinks: [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Skills & Certifications", href: "#skills" },
    { label: "Contact Me", href: "#contact" },
  ],
  hero: {
    greeting: "Hello,",
    name: "Tony",
    title: "I'm a frontend developer",
    roles: ["Web Developer", "Graphic Designer", "Web Designer"],
  },
  profile: {
    image: "./images/profile.jpg",
    summary:
      "Tony is a passionate and results-driven Software Developer with a Bachelor's degree in Computer Science. He has a strong foundation in programming, data structures, and algorithms, which enables him to develop efficient and scalable solutions. Proficient in technologies like Java, Python, React.js, Node.js, and MySQL, Tony has hands-on experience in both frontend and backend development. Throughout his academic journey, he worked on multiple projects, gaining expertise in software development, API integrations, and cloud deployment. His problem-solving mindset and analytical skills allow him to tackle complex technical challenges effectively. He is particularly interested in web development, database management, and system architecture, ensuring optimal performance and user experience. Tony enjoys working in collaborative environments where he can learn from others and contribute innovative ideas. He is a quick learner, constantly exploring new technologies and best practices to stay ahead in the ever-evolving tech industry.",
  },
  education: [
    {
      title: "BTech in Computer Science",
      place: "College of Engineering",
      value: "CGPA : 9.0",
      year: "Year of Graduation: 2024",
    },
    {
      title: "Intermediate (12th Grade)",
      place: "College of Intermediate",
      value: "CGPA : 9.5",
      year: "Year of Completion: 2020",
    },
    {
      title: "SSC (10th Grade)",
      place: "School of Secondary Education",
      value: "CGPA : 9.8",
      year: "Year of Completion: 2018",
    },
  ],
  projects: [
    {
      image: "./images/portfolio.jpg",
      alt: "Project 1",
      title: "Portfolio Website",
      description:
        "Project description: A personal portfolio website showcasing skills, projects, and contact information. Designed with a modern UI and responsive layout.",
      tech: "HTML, CSS, JavaScript",
    },
    {
      image: "./images/weather.jpg",
      alt: "Project 2",
      title: "Weather App",
      description:
        "Project description: A simple weather application that fetches real-time weather data from an API and displays temperature, humidity, and conditions for any location.",
      tech: "HTML, CSS, JavaScript, OpenWeather API",
    },
    {
      image: "./images/todo.png",
      alt: "Project 3",
      title: "To-Do List App",
      description:
        "Project description: A task management application that allows users to add, edit, and delete tasks with a simple and interactive UI.",
      tech: "HTML, CSS, JavaScript",
    },
  ],
  skills: [
    { name: "React.js", progress: 75 },
    { name: "Node.js", progress: 80 },
    { name: "Java & Spring Boot", progress: 70 },
    { name: "MySQL", progress: 65 },
    { name: "MongoDB", progress: 75 },
  ],
  certifications: [
    { name: "Certified React Developer - Udemy", link: "#" },
    { name: "Node.js & Express Certification - Coursera", link: "#" },
    { name: "Spring Boot Microservices - Udemy", link: "#" },
    { name: "Database Management with MySQL - IBM", link: "#" },
    { name: "MongoDB for Developers - MongoDB University", link: "#" },
    { name: "Web development using React Js - IBM", link: "#" },
  ],
  socialLinks: [
    { className: "linkedin", icon: "fa-brands fa-linkedin", href: "#" },
    { className: "github", icon: "fa-brands fa-github", href: "#" },
    { className: "twitter", icon: "fa-brands fa-twitter", href: "#" },
    { className: "instagram", icon: "fa-brands fa-instagram", href: "#" },
    { className: "email", icon: "fa-solid fa-envelope", href: "#" },
  ],
};

window.portfolioData = portfolioData;
