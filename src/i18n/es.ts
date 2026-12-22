import type en from "./en";
import { getCv } from "./cv";

const cv = getCv("es");

const es: typeof en = {
  meta: {
    title: "Jonathan Linenberg | DevOps · SRE · Platform Engineering",
    description:
      "Portfolio de Jonathan Linenberg: ingeniero DevOps con experiencia en SRE y Platform Engineering.",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    education: "Educación",
    hobbies: "Hobbies",
    contact: "Contacto",
    language: "Idioma",
  },
  hero: {
    greeting: "Hola, soy",
    name: "Jonathan Linenberg",
    roles: ["DevOps", "Platform Engineering", "SRE"],
    location: cv.location,
    tagline: "Senior DevOps Engineer con trayectoria en SRE y Platform Engineering: entrega automatizada, segura y eficiente en costos sobre Kubernetes y la nube.",
    downloadCv: "Descargá mi currículum",
    cvHref: "/cv/Jonathan-Linenberg-CV-es.pdf",
    photo: { src: "/images/profile.webp", alt: "Retrato de Jonathan Linenberg" },
  },
  about: {
    title: "Sobre mí",
    body: cv.summary,
    stackTitle: "Habilidades",
    skills: cv.skills,
  },
  experience: {
    title: "Experiencia",
    items: cv.experience,
  },
  projects: {
    title: "Proyectos",
    viewSource: "Ver código",
    items: [
      {
        name: "Proyecto uno",
        description: "Descripción breve del primer proyecto y el problema que resuelve.",
        tags: ["Go", "Kubernetes"],
        href: "https://github.com/jonathanlinenberg",
      },
      {
        name: "Proyecto dos",
        description: "Descripción breve del segundo proyecto y el problema que resuelve.",
        tags: ["OpenTofu", "Terragrunt"],
        href: "https://github.com/jonathanlinenberg",
      },
      {
        name: "Proyecto tres",
        description: "Descripción breve del tercer proyecto y el problema que resuelve.",
        tags: ["Python"],
        href: "https://github.com/jonathanlinenberg",
      },
    ],
  },
  education: {
    title: "Educación",
    certificationsTitle: "Certificaciones",
    items: cv.education,
    certifications: cv.certifications,
  },
  hobbies: {
    title: "Hobbies",
    items: [
      { icon: "🎸", name: "Hobby uno", description: "Una línea sobre por qué lo disfrutás." },
      { icon: "🏔️", name: "Hobby dos", description: "Una línea sobre por qué lo disfrutás." },
      { icon: "🎮", name: "Hobby tres", description: "Una línea sobre por qué lo disfrutás." },
    ],
  },
  contact: {
    title: "Contacto",
    body: "¿Querés hablar de un proyecto o una oportunidad? Encontrame acá:",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/jonathan-linenberg" },
      { label: "GitHub", href: "https://github.com/jonathanlinenberg" },
    ],
  },
  footer: "© 2026 Jonathan Linenberg",
};

export default es;
