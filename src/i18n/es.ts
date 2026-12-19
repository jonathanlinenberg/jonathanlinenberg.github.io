import type en from "./en";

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
    roles: ["DevOps", "SRE", "Platform Engineering"],
    tagline: "Diseño infraestructura confiable y automatizada, y las plataformas sobre las que construyen los equipos.",
    downloadCv: "Descargá mi currículum",
    cvHref: "/cv/Jonathan-Linenberg-CV-es.pdf",
    photo: { src: "/images/profile.svg", alt: "Retrato de Jonathan Linenberg" },
  },
  about: {
    title: "Sobre mí",
    body: "Reemplazá este texto con una breve presentación: quién sos, cómo trabajás y qué te importa de la confiabilidad y la automatización.",
    stackTitle: "Stack diario",
    stack: ["Kubernetes", "Helm", "OpenTofu", "Terragrunt", "Go", "Python", "CI/CD", "Observabilidad"],
  },
  experience: {
    title: "Experiencia",
    items: [
      {
        role: "Ingeniero DevOps",
        company: "Nombre de la empresa",
        period: "2023 – Actualidad",
        bullets: [
          "Describí un logro con un resultado medible.",
          "Describí otra responsabilidad o proyecto que lideraste.",
        ],
        tags: ["Kubernetes", "OpenTofu"],
      },
      {
        role: "Site Reliability Engineer",
        company: "Nombre de la empresa",
        period: "2021 – 2023",
        bullets: [
          "Describí un logro con un resultado medible.",
          "Describí otra responsabilidad o proyecto que lideraste.",
        ],
        tags: ["SLOs", "Respuesta a incidentes"],
      },
      {
        role: "Platform Engineer",
        company: "Nombre de la empresa",
        period: "2019 – 2021",
        bullets: [
          "Describí un logro con un resultado medible.",
          "Describí otra responsabilidad o proyecto que lideraste.",
        ],
        tags: ["Plataforma interna", "Golden paths"],
      },
    ],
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
    items: [
      {
        title: "Nombre de la carrera o programa",
        institution: "Nombre de la institución",
        period: "2014 – 2019",
      },
      {
        title: "Nombre de la certificación",
        institution: "Organización emisora",
        period: "2022",
      },
    ],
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
    links: [{ label: "GitHub", href: "https://github.com/jonathanlinenberg" }],
  },
  footer: "© 2026 Jonathan Linenberg",
};

export default es;
