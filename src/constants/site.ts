import { guides, checklistPath, resourcePath } from "./resources";
import { services } from "./services";

export const CONTACT_EMAIL = "garethareeves@hotmail.com";
export const PUBLICATION_URL = import.meta.env.VITE_SUBSTACK_PUBLICATION_URL || "https://garethareeves.substack.com";
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

export const pagePath = (path: string): string => path.replace(/\/+$/, "") + "/";

export const pages = {
  "/": {
    title: "Gareth Reeves | Academic proofreader in Cambridge",
    description: "Cambridge-based proofreader with a PhD in English literature. I proofread theses, journal articles and books for authors and researchers across the UK.",
  },
  "/services/": {
    title: "Proofreading services for UK authors and researchers | Gareth Reeves",
    description: "I offer proofreading from Cambridge to writers across the UK. See what I check in theses, journal articles and books, and how to request a quote.",
  },
  ...Object.fromEntries(services.map(service => [service.path, {
    title: service.name + " | Gareth Reeves",
    description: service.description,
  }])),
  [resourcePath]: {
    title: "Proofreading guides for authors and researchers | Gareth Reeves",
    description: "Read about proofreading quotes, university rules, spelling and Word revisions, or download a free thesis submission checklist.",
  },
  [checklistPath]: {
    title: "Thesis submission checklist | Gareth Reeves",
    description: "Check your thesis before submission with 15 practical checks for citations, tables, formatting and the final file. Download the free one-page PDF.",
  },
  ...Object.fromEntries(guides.map(guide => [guide.path, {
    title: guide.title + " | Gareth Reeves",
    description: guide.description,
    article: true,
  }])),
  "/about/": {
    title: "About Gareth Reeves | Cambridge proofreader",
    description: "Gareth Reeves is a Cambridge proofreader with a PhD in English literature from Durham University and specialist training in proofreading theses and dissertations.",
  },
  "/blog/": {
    title: "Essays on books and reading | Gareth Reeves",
    description: "I write about books and reading on Substack. Browse my latest posts and read more of my writing.",
  },
  "/contact/": {
    title: "Request a proofreading quote | Gareth Reeves",
    description: "Request an individual quote from Gareth Reeves, a proofreader based in Cambridge working with authors and researchers across the UK.",
  },
  "/privacy/": {
    title: "Privacy | Gareth Reeves",
    description: "How I use the information you send when you enquire about proofreading or request a quote.",
  },
} as const;
export const notFoundPage = {
  title: "Page not found | Gareth Reeves",
  description: "Find my proofreading services, read about me or get in touch about your writing.",
};
