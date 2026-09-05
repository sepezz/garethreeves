import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Section } from "../components/Section";
import { ContentPanel } from "../components/ContentPanel";

export const HomePage = (): JSX.Element => (
  <>
    <Box sx={{ bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.7fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
          <Stack spacing={2.5}>
            <Typography variant="overline" color="text.secondary">Academic proofreading · Cambridge</Typography>
            <Typography variant="h1">I help you prepare your writing for publication.</Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 620 }}>
              I’m Gareth Reeves, a freelance proofreader with a PhD in English literature.
              I check your writing with care for your meaning, your voice and the details.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} gap={1.5}>
              <Button component={RouterLink} to="/contact" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>Request a quote</Button>
              <Button component={RouterLink} to="/about" variant="text">About me</Button>
            </Stack>
          </Stack>
          <Box sx={{ borderLeft: { md: "2px solid" }, borderColor: { md: "divider" }, pl: { md: 4 }, py: 1 }}>
            <Typography variant="h2" sx={{ fontSize: "1.5rem", mb: 2 }}>A careful final read</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>I look for spelling, grammar, punctuation and consistency issues before you submit or publish your work.</Typography>
            <Typography color="text.secondary">I work in Microsoft Word, using Track Changes and comments so you can review my suggestions.</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
    <Section id="services" title="How I can help" description="I proofread books, theses, journal articles, reports and specialist writing. I’ll discuss your brief with you before we agree the scope.">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2.5 }}>
        {[
          { title: "Spelling, grammar and punctuation", text: "I look for mistakes that interrupt your reader or obscure your meaning, from a misplaced apostrophe to an overlooked word." },
          { title: "Consistency throughout", text: "I check that spelling choices, capitalisation and punctuation are consistent. Let me know if your publisher or organisation has a style guide." },
          { title: "Theses and dissertations", text: "I draw on my experience of doctoral research when reading academic work. I’ll need your institution’s proofreading policy so we can agree what is permitted." },
        ].map(({ title, text }) => <ContentPanel key={title}><Typography variant="h3" gutterBottom>{title}</Typography><Typography color="text.secondary">{text}</Typography></ContentPanel>)}
      </Box>
      <Typography color="text.secondary" maxWidth={800}>
        Proofreading is a final check of your text. If your draft needs substantial rewriting or changes to its argument or structure, tell me about it so we can discuss whether proofreading is the right next step.
      </Typography>
    </Section>
    <Section id="process" title="Working with me">
      <Box component="ol" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 3, listStyle: "none", p: 0, m: 0 }}>
        {[
          { title: "Tell me about your project", text: "Send me your document type, approximate word count and deadline. A short sample helps me understand the work." },
          { title: "Agree the details", text: "I’ll review your enquiry and discuss the scope, availability and fee with you before work begins." },
          { title: "Review my suggestions", text: "I return your Word document with tracked changes and comments. We can agree a style sheet if your project needs one." },
        ].map(({ title, text }, index) => <Box component="li" key={title} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 2 }}>
          <Typography color="primary" fontWeight={600} sx={{ mb: 1 }}>{String(index + 1).padStart(2, "0")}</Typography>
          <Typography variant="h3" gutterBottom>{title}</Typography><Typography color="text.secondary">{text}</Typography>
        </Box>)}
      </Box>
    </Section>
    <Section id="background" title="An understanding of academic writing">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" }, gap: 4, alignItems: "center" }}>
        <Stack spacing={2}>
          <Typography color="text.secondary">My PhD is in English literature. Having worked on a thesis myself, I understand the care that goes into a substantial piece of research and the importance of preserving the author’s meaning.</Typography>
          <Link component={RouterLink} to="/about">More about my background</Link>
        </Stack>
        <Box component="figure" sx={{ m: 0, p: 3, bgcolor: "background.paper", borderLeft: "3px solid", borderColor: "primary.main" }}>
          <Typography component="blockquote" sx={{ m: 0, fontSize: "1.65rem", mb: 1 }}>“truly reliable”</Typography>
          <Typography component="figcaption" variant="body2" color="text.secondary">Helena S, client<br />University of Cambridge</Typography>
        </Box>
      </Box>
    </Section>
    <Container maxWidth="lg" sx={{ pb: 4 }}>
      <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 4 }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} gap={3}>
          <Box><Typography variant="h2" gutterBottom>Tell me what you’re working on.</Typography><Typography color="text.secondary">I’ll help you work out whether my proofreading service suits your project.</Typography></Box>
          <Button component={RouterLink} to="/contact" variant="contained" sx={{ flexShrink: 0 }}>Request a quote</Button>
        </Stack>
      </Box>
    </Container>
  </>
);
