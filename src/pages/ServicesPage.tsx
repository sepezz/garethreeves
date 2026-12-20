import { useEffect, useRef, useState } from "react";
import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Section } from "../components/Section";
import { EDITORIAL_FONT } from "../theme";
import { services } from "../constants/services";

const questions = [
  ["How much does proofreading cost?", "I quote for each project individually. Send me the type of document, its approximate word count and your deadline. A short sample is helpful if you’d like me to see the writing before I quote."],
  ["How long will it take?", "That depends on the length of the document, the work involved and my availability. Tell me when you need it back, allowing time to review the changes. We’ll agree a return date before I begin."],
  ["Can you proofread my PhD thesis or dissertation?", "I can help where your institution allows it. Please send a link to the policy for your course so we can agree what I may check."],
  ["How does proofreading differ from copyediting?", "Copyediting can involve recasting sentences or changing the flow of a paragraph. I proofread finished drafts, checking for errors and inconsistencies while leaving decisions about the argument and wording with you."],
  ["How will I receive my document?", "I’ll return a Microsoft Word file. You can review each suggestion using Track Changes and read my comments alongside the text."],
  ["Do I need to share confidential material for a quote?", <>No. You can start with a description of the work. If you send a sample, remove identifying or sensitive details. Please raise any confidentiality requirements before sharing the manuscript. <Link component={RouterLink} to="/privacy/">Read my privacy notice</Link>.</>],
  ["Do you work with writers outside Cambridge?", "Yes. I’m based in Cambridge and accept proofreading enquiries from across the UK."],
] as const;

const Questions = (): JSX.Element => {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  // Keep native disclosures for visitors without scripts and preserve any early selection.
  useEffect(() => {
    const selected = list.current?.querySelector("details[open]");
    if (selected) setActive(Number(selected.getAttribute("data-index")));
    setReady(true);
  }, []);

  return (
    <Box ref={list} sx={{ borderBottom: 1, borderColor: "divider" }}>
      {questions.map(([question, answer], index) => {
        const expanded = active === index;
        const id = "faq-answer-" + index;
        const labelStyle = { cursor: "pointer", py: 2, fontFamily: EDITORIAL_FONT, fontSize: "1.35rem", lineHeight: 1.4 };
        const body = <Typography color="text.secondary" sx={{ pb: 3, maxWidth: 740 }}>{answer}</Typography>;
        return (
          <Box key={question} sx={{ borderTop: 1, borderColor: "divider" }}>
            {ready ? <>
              <Box component="button" type="button" aria-expanded={expanded} aria-controls={id}
                onClick={() => setActive(expanded ? null : index)}
                sx={{
                  ...labelStyle, display: "flex", alignItems: "baseline", gap: 1, width: "100%",
                  px: 0, border: 0, background: "none", color: "inherit", textAlign: "left",
                  "&::before": {
                    content: '""', borderBlock: "0.31em solid transparent", borderLeft: "0.59em solid currentColor",
                    transform: expanded ? "rotate(90deg)" : "none", transition: "transform 320ms ease-in-out",
                  },
                }}>
                {question}
              </Box>
              <Box id={id} aria-hidden={!expanded} sx={{
                display: "grid", gridTemplateRows: expanded ? "1fr" : "0fr",
                visibility: expanded ? "visible" : "hidden",
                transition: "grid-template-rows 320ms ease-in-out, visibility 320ms",
                "@media (prefers-reduced-motion: reduce)": { transition: "none" },
              }}>
                <Box sx={{ minHeight: 0, overflow: "hidden" }}>{body}</Box>
              </Box>
            </> : (
              <details name="service-faq" data-index={index}>
                <Box component="summary" sx={labelStyle}>{question}</Box>
                {body}
              </details>
            )}
          </Box>
        );
      })}
    </Box>
  );
};

export const ServicesPage = (): JSX.Element => (
  <>
    <Section id="services" heading="h1" title="What proofreading covers" description="Proofreading is most useful once you’re happy with the content and structure of your draft. It doesn’t include rewriting passages or revising your argument.">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: { xs: 3, md: 4 } }}>
        {services.map(({ name, path, description }) => (
          <Box key={path} sx={{ borderTop: 1, borderColor: "divider", pt: 2.5 }}>
            <Typography variant="h3" component="h2" sx={{ mb: 1.5 }}>
              <Link component={RouterLink} to={path} color="text.primary">{name}</Link>
            </Typography>
            <Typography color="text.secondary">{description}</Typography>
          </Box>
        ))}
      </Box>
      <Typography color="text.secondary" maxWidth={800}>
        I check spelling, grammar, punctuation and consistency. For specialist subjects, a short sample helps me decide whether I’m the right reader for your work.
      </Typography>
    </Section>

    <Section id="process" title="Working with me">
      <Box component="ol" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 4, listStyle: "none", p: 0, m: 0 }}>
        {[
          { title: "Tell me about your project", text: "Tell me what you’re writing and include an approximate word count and your deadline." },
          { title: "Agree the details", text: "We’ll agree the scope, fee and return date before I start. We can include a style sheet if you need one." },
          { title: "Review my suggestions", text: "I’ll return your Microsoft Word document with comments and tracked changes so you can accept or reject each suggestion." },
        ].map(({ title, text }, index) => (
          <Box component="li" key={title} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 2 }}>
            <Typography color="primary" sx={{ fontFamily: EDITORIAL_FONT, fontSize: "1.5rem", mb: 1 }}>{String(index + 1).padStart(2, "0")}</Typography>
            <Typography variant="h3" gutterBottom>{title}</Typography>
            <Typography color="text.secondary">{text}</Typography>
          </Box>
        ))}
      </Box>
    </Section>

    <Section id="questions" title="Frequently asked questions">
      <Questions />
      <Link component={RouterLink} to="/resources/" sx={{ display: "inline-block", mt: 3 }}>Explore the proofreading guides and thesis checklist</Link>
    </Section>

    <Container maxWidth="lg" sx={{ pb: 4 }}>
      <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: { xs: 4, md: 5 } }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} gap={3}>
          <Box>
            <Typography variant="h2" gutterBottom>Tell me what you’re working on.</Typography>
            <Typography color="text.secondary">I’ll help you work out whether my proofreading service suits your project.</Typography>
          </Box>
          <Button component={RouterLink} to="/contact/" variant="contained" sx={{ flexShrink: 0 }}>Request a quote</Button>
        </Stack>
      </Box>
    </Container>
  </>
);
