import { getCv } from "./cv";

const cv = getCv("en");

export default {
  meta: {
    title: "Jonathan Linenberg | DevOps · SRE · Platform Engineering",
    description:
      "Portfolio of Jonathan Linenberg: DevOps engineer with experience in SRE and Platform Engineering.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    hobbies: "Hobbies",
    contact: "Contact",
    language: "Language",
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Jonathan Linenberg",
    roles: ["DevOps", "Platform Engineering", "SRE"],
    location: cv.location,
    tagline: "Senior DevOps Engineer with an SRE and Platform Engineering background: automated, secure and cost-efficient delivery on Kubernetes and the cloud.",
    downloadCv: "Download my resume",
    cvHref: "/cv/Jonathan-Linenberg-Resume-en.pdf",
    photo: { src: "/images/profile.webp", alt: "Portrait of Jonathan Linenberg" },
  },
  about: {
    title: "About",
    body: cv.summary,
    stackTitle: "Skills",
    skills: cv.skills,
  },
  experience: {
    title: "Experience",
    items: cv.experience,
  },
  projects: {
    title: "Projects",
    viewSource: "View source",
    items: [
      {
        name: "Project one",
        description: "Short description of the first project and the problem it solves.",
        tags: ["Go", "Kubernetes"],
        href: "https://github.com/jonathanlinenberg",
      },
      {
        name: "Project two",
        description: "Short description of the second project and the problem it solves.",
        tags: ["OpenTofu", "Terragrunt"],
        href: "https://github.com/jonathanlinenberg",
      },
      {
        name: "Project three",
        description: "Short description of the third project and the problem it solves.",
        tags: ["Python"],
        href: "https://github.com/jonathanlinenberg",
      },
    ],
  },
  education: {
    title: "Education",
    certificationsTitle: "Certifications",
    items: cv.education,
    certifications: cv.certifications,
  },
  hobbies: {
    title: "Hobbies",
    items: [
      { icon: "🎸", name: "Hobby one", description: "A line about why you enjoy it." },
      { icon: "🏔️", name: "Hobby two", description: "A line about why you enjoy it." },
      { icon: "🎮", name: "Hobby three", description: "A line about why you enjoy it." },
    ],
  },
  contact: {
    title: "Contact",
    body: "Want to talk about a project or an opportunity? Find me here:",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/jonathan-linenberg" },
      { label: "GitHub", href: "https://github.com/jonathanlinenberg" },
    ],
  },
  footer: "© 2026 Jonathan Linenberg",
};
