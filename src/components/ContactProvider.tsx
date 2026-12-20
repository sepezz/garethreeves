import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { emptyContact, encodeContact, type ContactFields } from "../lib/contact";

type ContactContextValue = {
  fields: ContactFields;
  change: (field: keyof ContactFields, value: string) => void;
  submit: () => Promise<void>;
  submitting: boolean;
  status: "idle" | "success" | "error" | "uncertain";
};
const ContactContext = createContext<ContactContextValue | null>(null);

export const ContactProvider = ({ children }: { children: ReactNode }): JSX.Element => {
  // Keep drafts in memory across routes. Never persist unpublished writing in browser storage.
  const [fields, setFields] = useState<ContactFields>(() => {
    const draft = { ...emptyContact };
    const form = typeof document !== "undefined" && document.querySelector<HTMLFormElement>('#root form[name="contact"]');
    if (form) {
      const values = new FormData(form);
      for (const key of Object.keys(draft) as (keyof ContactFields)[]) {
        draft[key] = String(values.get(key) ?? "");
      }
    }
    return draft;
  });
  const [status, setStatus] = useState<ContactContextValue["status"]>("idle");
  const [submitting, setSubmitting] = useState(false);
  const busy = useRef(false);
  const change = (field: keyof ContactFields, value: string): void => {
    setFields((current) => ({ ...current, [field]: value }));
    setStatus("idle");
  };
  const submit = async (): Promise<void> => {
    if (busy.current) return;
    busy.current = true;
    setSubmitting(true);
    setStatus("idle");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeContact(fields),
        signal: controller.signal,
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setFields({ ...emptyContact });
      setStatus("success");
    } catch {
      setStatus("uncertain");
    } finally {
      clearTimeout(timeout);
      busy.current = false;
      setSubmitting(false);
    }
  };
  return <ContactContext.Provider value={{ fields, change, submit, submitting, status }}>{children}</ContactContext.Provider>;
};
export const useContact = (): ContactContextValue => {
  const context = useContext(ContactContext);
  if (!context) throw new Error("ContactForm requires ContactProvider");
  return context;
};
