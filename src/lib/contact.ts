export type ContactFields = {
  name: string;
  email: string;
  wordCount: string;
  deadline: string;
  message: string;
  sample: string;
  "bot-field": string;
};
export const emptyContact: ContactFields = {
  name: "", email: "", wordCount: "", deadline: "", message: "", sample: "", "bot-field": "",
};
export const encodeContact = (fields: ContactFields): string =>
  new URLSearchParams({ "form-name": "contact", ...fields }).toString();
