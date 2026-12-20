export const services = [
  {
    path: "/services/academic-proofreading/",
    name: "Academic proofreading",
    description: "Proofreading for research reports, conference papers and academic chapters. Find out how I handle terminology, quotations and house style.",
    intro: "Research reports and chapters often bring together passages written months apart. I read the whole piece with an eye to the small differences that can creep in between drafts.",
    sections: [
      {
        heading: "Terms that carry meaning",
        text: "Two similar expressions may have quite different meanings in your field. If you switch between them, I’ll query the change where it looks unintentional. A short list of key terms is especially helpful if you use a familiar word in a specialised sense.",
      },
      {
        heading: "Quotations and spelling conventions",
        text: "A quotation may use American spelling in a chapter written in British English. I treat quoted words separately from your own prose. If an apparent error might belong to the original, I’ll leave a comment for you to check against the source.",
      },
      {
        heading: "When several people have contributed",
        text: "If you’re bringing together sections from different authors, send me any agreed editorial guidance. We can decide which conventions to apply throughout the report and which choices to leave to individual contributors.",
      },
    ],
    brief: ["The intended audience and approximate word count", "Any departmental or publisher’s style guide", "Your deadline and, if useful, a short extract"],
  },
  {
    path: "/services/thesis-and-dissertation-proofreading/",
    name: "Thesis and dissertation proofreading",
    description: "Preparing a PhD thesis or dissertation for submission? See how I agree the scope of proofreading with you under your university’s rules.",
    intro: "I hold a PhD in English literature from Durham University and have completed the CIEP course Proofreading Theses and Dissertations. Before we begin, I’ll need to see your university’s proofreading policy.",
    sections: [
      {
        heading: "Start with the rules for your course",
        text: "Send me the relevant guidance, including any instructions from your department. If the rules leave a question open, check with your supervisor or course team before we proceed. We’ll agree which corrections I may suggest and which passages, if any, I should leave untouched.",
      },
      {
        heading: "Keep the argument your own",
        text: "Within the agreed limits, I can flag slips in grammar, punctuation and spelling. If a sentence has two possible readings, I’ll leave the interpretation to you. Your analysis, conclusions and choice of evidence remain yours.",
      },
      {
        heading: "Allow time for your own review",
        text: "Work backwards from your submission date. Leave time to read each suggestion, resolve comments and check the final document after making changes. Tell me when you need the file back as well as when the thesis is due.",
      },
    ],
    brief: ["A link to your institution’s policy", "Your degree and the chapters you want checked", "The word count, return date and submission deadline"],
  },
  {
    path: "/services/journal-article-proofreading/",
    name: "Journal article proofreading",
    description: "A final check of your journal article after revisions. Find out what to send with your manuscript, from the abstract to the journal’s author guidelines.",
    intro: "After a round of revisions, it’s easy to overlook an old term in the abstract or a sentence that no longer fits its surroundings. I proofread the version you plan to submit.",
    sections: [
      {
        heading: "Read the abstract alongside the article",
        text: "A reader may encounter your abstract on its own. I look for unexplained abbreviations and changes in terminology between the abstract and the main text. If the two appear to say different things, I’ll ask you to check the wording.",
      },
      {
        heading: "Follow the journal’s house style",
        text: "Please send a link to the instructions for authors. They help me decide which spelling conventions, capitalisation and punctuation to follow. If you have a separate query about references or formatting, raise it when we agree the scope.",
      },
      {
        heading: "Choose the right version",
        text: "For a resubmission, finish incorporating the reviewers’ suggestions before sending the manuscript. Let me know which changes are still under discussion so we can avoid working on text that is about to be replaced.",
      },
    ],
    brief: ["The journal name and instructions for authors", "The word count, including the abstract", "Your submission date and any outstanding revisions"],
  },
  {
    path: "/services/book-proofreading/",
    name: "Book proofreading",
    description: "Proofreading for authors working in Microsoft Word. See how I approach a book’s voice, spelling choices and consistency across chapters.",
    intro: "A book gives its reader time to notice details that change from one chapter to another. Once the manuscript has its final shape, I look for slips that could distract from the writing.",
    sections: [
      {
        heading: "Read across chapters",
        text: "A place name may gain a hyphen halfway through a book, or a title may be capitalised differently in later chapters. I check these choices across the manuscript. If you already have a style sheet, I’ll work from it.",
      },
      {
        heading: "Preserve the voice of the book",
        text: "A fragment of dialogue or an unusual turn of phrase may be deliberate. Where a correction could alter the rhythm or sense of a passage, I’ll flag it for you to consider. A representative extract helps me get a feel for the prose.",
      },
      {
        heading: "Prepare the manuscript",
        text: "I work in Microsoft Word. If the book is split into files, tell me the chapter order and which parts you’d like included, such as the introduction or acknowledgements. We can also agree a style sheet to record spelling and punctuation decisions.",
      },
    ],
    brief: ["A brief description of the book and its readership", "The total word count and number of files", "Your publishing schedule and any house style"],
  },
];

export type Service = (typeof services)[number];

export const breadcrumbsFor = (service: Service) => [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services/" },
  { name: service.name, path: service.path },
];
