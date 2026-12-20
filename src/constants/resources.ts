import { services, type Service } from "./services";

export const resourcePath = "/resources/";
export const checklistPath = "/resources/thesis-submission-checklist/";
export const checklistPdf = "/thesis-submission-checklist.pdf";

type Guide = {
  path: string;
  title: string;
  description: string;
  service: Service["path"];
  related: string[];
  lead: string;
  sections: { heading: string; paragraphs: string[] }[];
  reference?: { name: string; url: string };
};

export const guides: Guide[] = [
  {
    path: "/resources/when-is-a-thesis-ready-for-proofreading/",
    related: ["/resources/dissertation-proofreading-rules/", "/resources/review-track-changes-word/"],
    title: "When is a thesis ready for proofreading?",
    description: "How to tell whether to send a thesis to a proofreader now or wait for one more round of revisions.",
    service: "/services/thesis-and-dissertation-proofreading/",
    lead: "I suspect that, given the opportunity, I could go on revising the first sentence of my thesis indefinitely. There is, fortunately, a fairly substantial difference between wanting to rewrite a sentence and having to rewrite a chapter.",
    sections: [
      { heading: "What’s still to come?", paragraphs: [
        "Suppose you’re waiting for your supervisor’s comments on Chapter Four. Will they have much bearing on Chapter One? This strikes me as a more useful question than how nearly finished Chapter Four is.",
        "If the answer is yes, I’d wait. You may find yourself qualifying a claim in the introduction, moving a passage into the preceding chapter and dispensing with quite a bit of the conclusion. You’ll then have a number of freshly written passages which nobody else has read.",
        "If you’re waiting for the page number of a quotation, on the other hand, put a conspicuous reminder in the text and tell me what it means. Do a search for all such reminders before you submit.",
      ] },
      { heading: "A small experiment", paragraphs: [
        "Read the last paragraph of each chapter followed by the first paragraph of the next. I’d include the introduction and conclusion in this exercise. It’s surprisingly easy to promise the reader a discussion of something you’ve already dealt with at considerable length.",
        "If you find yourself moving whole sections about, give yourself time to do that. If you’re changing ‘in the following chapter’ to ‘in Chapter Six’, you’re probably rather nearer the end.",
      ] },
      { heading: "When to get in touch", paragraphs: [
        "You needn’t wait until you’re ready to send the thesis to enquire about a date. Let me know when you expect to have a complete draft, when you have to submit it and what your university permits. Allow yourself a few days, if you can, to consider the suggestions. You’re going to have to read the thing again.",
      ] },
    ],
  },
  {
    path: "/resources/proofreading-cost-uk/",
    related: ["/resources/proofreading-or-copyediting/", "/resources/when-is-a-thesis-ready-for-proofreading/"],
    title: "What do I need for a proofreading quote?",
    description: "Why I quote for each manuscript individually, which words to count and how to choose a useful sample.",
    service: "/services/academic-proofreading/",
    lead: "How long does it take to read a book? I should want to know which book. I’d be rather more inclined to ask for a look at it if I were being asked to proofread it.",
    sections: [
      { heading: "Which 5,000 words?", paragraphs: [
        "Take a 5,000-word essay on a novel. You might quote half a dozen sentences from the novel and refer to very little else. You might equally well have devoted a fifth of the essay to an account of what thirty or forty other people have had to say about it. I’d quite like to see the footnotes to the second essay.",
        "That’s why I quote for each piece of work individually. When you send me a word count, let me know whether it includes the notes, bibliography, tables and appendices, and which of these you’d like me to read.",
      ] },
      { heading: "A page from the middle", paragraphs: [
        "The obvious thing to send me, if you’ve written a thesis, is the abstract. It’s a very good way of telling me what the thesis is about. It tells me rather less about what I’m going to find on page 163.",
        "If you’d like to send a sample, a page or two from the middle of a chapter, notes and all, would be ideal. You’re welcome to remove names and other identifying details, or simply describe the work to begin with.",
      ] },
      { heading: "Two dates", paragraphs: [
        "When will the manuscript be ready for me to read, and when would you like it back? If you have to submit it on Friday, you may well want it back on Monday. Tell me which Monday you have in mind and I’ll check my diary. We’ll agree what I’ll read, the fee and the return date before I start.",
      ] },
    ],
  },
  {
    path: "/resources/dissertation-proofreading-rules/",
    related: ["/resources/when-is-a-thesis-ready-for-proofreading/", "/resources/proofreading-cost-uk/"],
    title: "Am I allowed to have my dissertation proofread?",
    description: "Where to find the rules for your dissertation and what to ask your department before involving a proofreader.",
    service: "/services/thesis-and-dissertation-proofreading/",
    lead: "‘My supervisor has read it’ might seem a fairly conclusive answer to the question of whether you’re allowed to have somebody else read your dissertation. There’s a good deal riding on who the somebody else is.",
    sections: [
      { heading: "Find the rule that applies to your work", paragraphs: [
        "Start with the handbook for your course and the instructions for this particular assessment. Look for ‘third-party proofreading’, ‘editorial assistance’ and ‘academic integrity’. Check the year on the front of the handbook. University websites can be quite generous in their provision of old handbooks.",
        "Read the terms of any exception carefully. A rule referring to the word limit for an assignment, for instance, is talking about the number of words you’re allowed to write. The number you’ve actually written may be rather different.",
      ] },
      { heading: "What would the reader do?", paragraphs: [
        "Consider a paragraph in which you discuss two critics. By the third sentence I’ve lost track of which of them ‘she’ refers to. I could put a question in the margin. I could also substitute the name of the critic I think you mean. In doing the latter I might just have attributed an opinion to somebody who went to considerable pains to refute it.",
        "Even a query in the margin may be outside the scope of the help you’re allowed. If the wording is unclear, I’d put a specific question to the person responsible for the assessment.",
      ] },
      { heading: "An enquiry to your department", paragraphs: [
        "‘May I ask an independent proofreader to mark possible errors in spelling, punctuation and grammar in my dissertation? Are comments on ambiguous wording permitted? If so, where should I acknowledge the help, and do I need to keep a marked copy?’",
        "Keep the reply. If permission is given, send me the relevant guidance before sending any of the dissertation. If third-party proofreading is ruled out, you’ll need to do the final read yourself.",
      ] },
    ],
  },
  {
    path: "/resources/proofreading-or-copyediting/",
    related: ["/resources/proofreading-cost-uk/", "/resources/review-track-changes-word/"],
    title: "Proofreading or copyediting — which do I need?",
    description: "A way to decide how much editorial help your manuscript needs before you commission a final read.",
    service: "/services/book-proofreading/",
    lead: "There’s a minor character in your novel called Mrs Leigh. On page 217, after an absence of some 150 pages, she reappears as Mrs Lee. I’m pleased to see her again, though I’m a little doubtful about the spelling.",
    sections: [
      { heading: "The return of Mrs Leigh", paragraphs: [
        "A proofreader can flag the discrepancy and ask you which spelling you want. There may, of course, be two women. In which case you might reasonably ask whether a reader who has forgotten the existence of one of them has been paying sufficient attention.",
        "You might also want somebody to look back through the intervening chapters and suggest where a reminder would be helpful. That’s a different request. And if you’re wondering whether Mrs Lee ought to be in the novel at all, you’re asking a question about the book’s construction.",
      ] },
      { heading: "How much of the wording is settled?", paragraphs: [
        "A copyeditor can work through a manuscript with you on matters of phrasing, clarity, consistency and style. If you’re forever coming up against sentences which say more or less what you mean, and you’d welcome suggestions for recasting them, I’d enquire about copyediting.",
        "Proofreading comes towards the end. You’re happy with the sentences. You’d like someone to spot the word you’ve left out of one of them, the old spelling of a name and the footnote which still refers to a chapter by its former title.",
      ] },
      { heading: "Try writing the brief", paragraphs: [
        "Pick a page that troubles you. Write down two or three things you’d like a reader to do with it. Send those along with the page when you enquire. There’s a certain amount of overlap in the use of editorial terms, and a specimen page has the considerable advantage of being the very thing you want someone to work on.",
        "I offer proofreading. If you’re still revising the book extensively, I’d leave the final read until those revisions are in place.",
      ] },
    ],
  },
  {
    path: "/resources/british-or-american-english/",
    related: ["/resources/proofreading-or-copyediting/", "/resources/review-track-changes-word/"],
    title: "British or American English in academic writing?",
    description: "Choosing a spelling convention for a journal article and knowing when to leave a quotation, title or proper name alone.",
    service: "/services/journal-article-proofreading/",
    lead: "What would you do with the ‘u’ in the title of a British article about the American novel? I’m thinking of an article called ‘The Colour of Money in The Color Purple’. I’d leave it exactly where it is.",
    sections: [
      { heading: "Whose spelling is it?", paragraphs: [
        "The first colour belongs to the author of the article. The second belongs to the title of Alice Walker’s novel. A decision to use British English in your own prose scarcely entitles you to retitle the book.",
        "The same consideration applies to passages you quote. Check them against the edition you cite. An American edition of a British novel may be of particular interest to you precisely because of the liberties somebody has taken with the spelling.",
      ] },
      { heading: "A word about Oxford", paragraphs: [
        "The ‘z’ in ‘organize’ is sometimes taken as conclusive evidence that an American has been at work on the manuscript. British writers use it too. Oxford University Press is associated with the ‘-ize’ spelling. The University of Oxford’s own communications style guide prefers ‘-ise’. It’s worth knowing which Oxford you’ve been asked to follow.",
        "Look first at the journal’s instructions for authors. If the choice is yours, make a brief note of it, together with a few of the words you use most often. ‘Behaviour’, ‘centre’ and ‘organisation’ might do for one article. A paper on literary criticism is quite likely to require a decision about ‘analyse’.",
      ] },
      { heading: "One occurrence at a time", paragraphs: [
        "Search for the alternative spellings in your finished draft. Pause over each result, particularly in the bibliography. An article title, the name of a research centre and three lines of your own prose can all occur in the same footnote. I’d be wary of asking ‘Replace All’ to distinguish between them.",
      ] },
    ],
    reference: { name: "University of Oxford guidance on word usage and spelling", url: "https://www.ox.ac.uk/about/the-university/brand/style-guide/words" },
  },
  {
    path: "/resources/review-track-changes-word/",
    related: ["/resources/british-or-american-english/", "/resources/when-is-a-thesis-ready-for-proofreading/"],
    title: "How to review a proofread document in Word",
    description: "How to read tracked changes, deal with comments and check the version of your Word document you intend to submit.",
    service: "/services/academic-proofreading/",
    lead: "The first thing I’d do on receiving a chapter covered in coloured marks is make them disappear. I’d quite like to read the chapter.",
    sections: [
      { heading: "Read it through once", paragraphs: [
        "Keep the file you were sent and work on a copy. In the Review tab in Word, choose No Markup from the display options. You can now read the text as it would stand if you accepted all the changes. You haven’t accepted any of them.",
        "If a sentence strikes you as odd, make a note of it. It’s useful to have formed an opinion of the sentence before you find out which of you was responsible for it.",
      ] },
      { heading: "Put the marks back", paragraphs: [
        "Choose All Markup. Under Show Markup, check that you’re seeing insertions and deletions and the changes made by all reviewers. Place the cursor at the beginning of the document and use Next in the Changes group to find a revision.",
        "Read the whole sentence. Choose Accept if you want to keep the change or Reject if you prefer the original. You may, on reflection, prefer a third version. In that case I’d settle the tracked change first, then type the wording I wanted. Check whether Track Changes is still on before making your own amendments.",
        "Open the Comments pane separately. A question about a date on page 20 may have implications for the next fifty pages. Deal with those before you resolve the comment.",
      ] },
      { heading: "Which file are you sending?", paragraphs: [
        "Keep the marked copy if you need a record. In the version intended for submission, check for outstanding revisions and remove comments that shouldn’t go to the reader. Resolving a comment leaves it in the document. Delete it if it has to go.",
        "Close the file and open it again. If you’re submitting a PDF, open that too. I’d give particular attention to any page on which a footnote was only just managing to stay put.",
      ] },
    ],
    reference: { name: "Microsoft’s guide to accepting and rejecting changes in Word", url: "https://support.microsoft.com/en-us/word/accept-or-reject-tracked-changes-in-word" },
  },
];

export const guidesFor = (service: Service) => guides.filter(guide => guide.service === service.path);
export const serviceFor = (guide: Guide) => services.find(service => service.path === guide.service)!;
export type { Guide };

export const socialPreview = (path: string) => {
  const guide = guides.find(item => item.path === path);
  return guide
    ? { image: "/guides/" + guide.path.split("/")[2] + ".png", alt: guide.title + " — Gareth Reeves" }
    : { image: "/social-preview.png", alt: "Gareth Reeves Editorial" };
};
