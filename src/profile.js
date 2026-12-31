export const animation = { animate: true, duration: 750, once: false };
export const header = { name: "Sweta Swarnakar" };
export const background = { type: "Particle" };
export const section2title = "About Me";
export const about = {
  paragraph: "I'm a Software Engineer with 4+ years of experience building and maintaining web applications in product-driven environments. I specialize in frontend development with React.js and JavaScript, with hands-on experience in backend development using Node.js and Express.js. I enjoy building scalable applications, developing intuitive user experiences, and solving engineering problems that make products better.",
};

export const skillsBar = [
  { name: "JavaScript (ES6+)", faClass: "fab fa-js" },
  { name: "React.js", faClass: "fab fa-react" },
  { name: "HTML5", faClass: "fab fa-html5" },
  { name: "CSS3", faClass: "fab fa-css3" },
  { name: "SCSS", faClass: "fab fa-sass" },
  { name: "Redux", faClass: "fas fa-code-branch" },
  { name: "Node.js", faClass: "fab fa-node" },
  { name: "Express.js", faClass: "fas fa-server" },
  { name: "REST APIs", faClass: "fas fa-exchange-alt" },
  { name: "JWT Authentication", faClass: "fas fa-key" },
  { name: "MongoDB", faClass: "fas fa-database" },
  { name: "SQL", faClass: "fas fa-database" },
  { name: "Redis", faClass: "fas fa-memory" },
  { name: "Git", faClass: "fab fa-git-alt" },
  { name: "GitHub", faClass: "fab fa-github" },
  { name: "CI/CD", faClass: "fas fa-code-branch" },
  { name: "Vercel", faClass: "fas fa-cloud" },
  { name: "Netlify", faClass: "fas fa-cloud" },
  { name: "Render", faClass: "fas fa-cloud" },
];

export const education = {
  // TODO: Add verified qualification, institution, graduation year, and location.
  qualification: "B.Tech in Electronics & Communication Engineering",
  institution: "MAKAUT",
  details: "Graduated in 2019 | GPA: 7.84/10 | 4-year undergraduate program",
};
export const experience = {
  company: "Freshworks",
  role: "Software Engineer",
  // TODO: Add verified employment dates and location.
  period: "9th May 2022 - 8th May 2026",
  technologies: ["JavaScript", "React.js", "Node.js", "Express.js", "API Integration"],
};

export const section3Title = "Selected Projects";
export const projects = [
  {
    id: "project1", name: "InkForge — AI Powered Book Discovery Platform",
    des: "A full-stack book discovery platform combining a React frontend, Node.js API, and Python recommendation service. The repository documents book browsing, authenticated reading and downloads, preference-based recommendations, Redis caching, and an EPUB reader.",
    skills: ["React (Vite)", "Node.js", "Express.js", "MongoDB", "Redis", "REST APIs"],
    url: "https://inkforge-web.vercel.app", link: "https://github.com/Sweta-Swarnakar/hybrid-ml-recommendation-platform",
  },
  {
    id: "project2", name: "Myntra Clone",
    des: "A fashion ecommerce interface with product browsing and shopping flows, built as a frontend project.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Redux", "Material UI", "JSON Server"],
    url: "https://myntraweb13.netlify.app/", link: "",
  },
  {
    id: "project3", name: "Orbitz Clone",
    des: "A hotel booking website recreation with a client-side experience backed by browser local storage.",
    skills: ["HTML", "CSS", "JavaScript", "Local Storage"],
    url: "https://sweta-swarnakar.github.io/Orbitz-clone/", link: "https://github.com/Sweta-Swarnakar/Orbitz-clone",
  },
  {
    id: "project4", name: "eBay Clone",
    des: "An ecommerce interface for browsing a range of products, using a mock server and local storage.",
    skills: ["HTML", "CSS", "JavaScript", "Mock Server", "Local Storage"],
    url: "https://sweta-swarnakar.github.io/ebay-clone/", link: "https://github.com/Sweta-Swarnakar/ebay-clone",
  },
  {
    id: "project5", name: "Food Recipe App",
    des: "A small recipe lookup application that fetches recipe information for visitors.",
    skills: ["HTML", "CSS", "JavaScript", "Fetch API"],
    url: "https://foodrecipechecking.netlify.app/", link: "https://github.com/Sweta-Swarnakar/food-recipe-app",
  },
];
export const section4Title = "Writing";
export const miscellaneous = [
  { id: "misc1", name: "Clone of Orbitz.com", url: "https://sweta90.hashnode.dev/clone-of-orbitzcom-a-solo-project", des: "A blog about the Orbitz clone." },
  { id: "misc2", name: "eBay Clone", url: "https://sweta90.hashnode.dev/ebay-clone-project", des: "A blog about the eBay clone." },
];
export const section5Title = "Get in Touch";
export const contact = {
  contactUrl: "https://formspree.io/f/xnqwpkkp",
  pitch: "I'm always interested in connecting with engineers, recruiters, and people working on interesting products and engineering challenges.",
};
export const resumePath = `${process.env.PUBLIC_URL}/sweta-swarnakar-resume.pdf`;
export const social = {
  github: "https://github.com/Sweta-Swarnakar",
  linkedin: "https://www.linkedin.com/in/sweta-swarnakar-0346b616b/",
  Gmail: "Swarnakarsweta@gmail.com",
  phone: "+91 8373043127",
};
