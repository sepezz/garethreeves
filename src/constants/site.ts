export const CONTACT_EMAIL = "garethareeves@hotmail.com";
export const PUBLICATION_URL = import.meta.env.VITE_SUBSTACK_PUBLICATION_URL || "https://garethareeves.substack.com";
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

export const pages = {
  "/": {
    title: "Gareth Reeves | Academic proofreader in Cambridge",
    description: "I’m Gareth Reeves, a freelance proofreader in Cambridge with a PhD in English literature. I check your writing with care for your meaning and voice.",
  },
  "/about": {
    title: "About me | Gareth Reeves",
    description: "Find out about my background in English literature and my approach to academic proofreading.",
  },
  "/blog": {
    title: "My writing | Gareth Reeves",
    description: "I write about books and reading on Substack. Browse my latest posts and read more of my writing.",
  },
  "/contact": {
    title: "Request a proofreading quote | Gareth Reeves",
    description: "Tell me about your project, word count and deadline to discuss proofreading and request a quote.",
  },
  "/privacy": {
    title: "Privacy | Gareth Reeves",
    description: "How I use the information you send when you enquire about proofreading or request a quote.",
  },
} as const;
export const notFoundPage = {
  title: "Page not found | Gareth Reeves",
  description: "Find my proofreading services, read about me or get in touch about your writing.",
};
