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
    roles: ["DevOps", "SRE", "Platform Engineering"],
    tagline: "I design reliable, automated infrastructure and the platforms teams build on.",
    downloadCv: "Download my resume",
    cvHref: "/cv/Jonathan-Linenberg-Resume-en.pdf",
    photo: { src: "/images/profile.svg", alt: "Portrait of Jonathan Linenberg" },
  },
  about: {
    title: "About",
    body: "Replace this text with a short introduction: who you are, how you work and what you care about in reliability and automation.",
    stackTitle: "Daily stack",
    stack: ["Kubernetes", "Helm", "OpenTofu", "Terragrunt", "Go", "Python", "CI/CD", "Observability"],
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "DevOps Engineer",
        company: "Company name",
        period: "2023 – Present",
        bullets: [
          "Describe an achievement with a measurable result.",
          "Describe another responsibility or project you led.",
        ],
        tags: ["Kubernetes", "OpenTofu"],
      },
      {
        role: "Site Reliability Engineer",
        company: "Company name",
        period: "2021 – 2023",
        bullets: [
          "Describe an achievement with a measurable result.",
          "Describe another responsibility or project you led.",
        ],
        tags: ["SLOs", "Incident response"],
      },
      {
        role: "Platform Engineer",
        company: "Company name",
        period: "2019 – 2021",
        bullets: [
          "Describe an achievement with a measurable result.",
          "Describe another responsibility or project you led.",
        ],
        tags: ["Internal platform", "Golden paths"],
      },
    ],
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
    items: [
      {
        title: "Degree or program name",
        institution: "Institution name",
        period: "2014 – 2019",
      },
      {
        title: "Certification name",
        institution: "Issuing organization",
        period: "2022",
      },
    ],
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
    links: [{ label: "GitHub", href: "https://github.com/jonathanlinenberg" }],
  },
  footer: "© 2026 Jonathan Linenberg",
};
