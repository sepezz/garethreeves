import { PUBLICATION_URL } from "./site";

export const DOCTORAL_THESIS = {
  title: "Education or Exile: Individualism and Social Utility, 1870–1914",
  url: "https://etheses.durham.ac.uk/id/eprint/16177/",
};

// Selected from Gareth’s published Modern Library Top 100 series.
// These are fixed selections; the full writing page retains the live feed.
export const SELECTED_WRITING = [
  {
    book: "Brideshead Revisited",
    author: "Evelyn Waugh",
    number: 80,
    url: `${PUBLICATION_URL}/p/modern-library-top-100-brideshead`,
  },
  {
    book: "The Adventures of Augie March",
    author: "Saul Bellow",
    number: 81,
    url: `${PUBLICATION_URL}/p/modern-library-top-100-the-adventures`,
  },
] as const;
