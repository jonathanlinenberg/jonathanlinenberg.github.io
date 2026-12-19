import source from "../../cv/cv.yaml";

/** The resume data lives in `cv/cv.yaml`, shared with the PDF generator. */
type Lang = "en" | "es";

const MONTHS: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
};
const PRESENT: Record<Lang, string> = { en: "Present", es: "Actualidad" };

function localize<T = any>(node: any, lang: Lang): T {
  if (Array.isArray(node)) return node.map((item) => localize(item, lang)) as T;
  if (node && typeof node === "object") {
    if ("en" in node && "es" in node) return node[lang];
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, localize(v, lang)])) as T;
  }
  return node;
}

function month(value: string | Date, lang: Lang): string {
  const [year, mm] = (value instanceof Date ? value.toISOString().slice(0, 7) : String(value)).split("-");
  return `${MONTHS[lang][Number(mm) - 1]} ${year}`;
}

function period(entry: any, lang: Lang): string {
  if (entry.date) return month(entry.date, lang);
  const end = entry.end ? month(entry.end, lang) : PRESENT[lang];
  return `${month(entry.start, lang)} – ${end}`;
}

export interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
}
export interface Study {
  title: string;
  institution: string;
  period: string;
}
export interface Certification {
  name: string;
  issuer: string;
  period: string;
  href: string;
}
export interface SkillGroup {
  label: string;
  items: string[];
}
export interface Cv {
  summary: string;
  location: string;
  experience: Job[];
  education: Study[];
  certifications: Certification[];
  skills: SkillGroup[];
}

export function getCv(lang: Lang): Cv {
  const data = localize(source, lang);
  return {
    summary: data.summary as string,
    location: data.profile.location as string,
    experience: data.experience.map((job: any): Job => ({
      role: job.position as string,
      company: job.company as string,
      location: job.location as string,
      period: period(job, lang),
      summary: (job.summary ?? "") as string,
      bullets: job.highlights as string[],
      tags: job.tags as string[],
    })),
    education: data.education.map((item: any): Study => ({
      title: `${item.area}${item.degree ? ` (${item.degree})` : ""}`,
      institution: item.institution as string,
      period: period(item, lang),
    })),
    certifications: data.certifications.map((cert: any): Certification => ({
      name: cert.name as string,
      issuer: cert.institution as string,
      period: period(cert, lang),
      href: (cert.url ?? "") as string,
    })),
    skills: data.skills.map((group: any): SkillGroup => ({
      label: group.label as string,
      items: group.items as string[],
    })),
  };
}
