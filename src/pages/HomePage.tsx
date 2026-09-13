import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Section } from "../components/Section";
import { DOCTORAL_THESIS, SELECTED_WRITING } from "../constants/writing";
import { EDITORIAL_FONT } from "../theme";

export const HomePage = (): JSX.Element => (
  <>
    <Box sx={{ bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.8fr) minmax(0, 1fr)" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Stack spacing={3}>
            <Typography variant="overline" color="text.secondary">Academic proofreading · Cambridge</Typography>
            <Typography variant="h1" sx={{ maxWidth: 730 }}>
              I help you prepare your writing for <Box component="span" sx={{ fontStyle: "italic", color: "primary.main" }}>publication.</Box>
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 560, fontSize: "1.0625rem" }}>
              I’m Gareth Reeves, a freelance proofreader with a PhD in English literature.
              I check your writing with care for your meaning, your voice and the details.
            </Typography>
            <Stack direction="row" gap={1.5} alignItems="center" flexWrap="wrap">
              <Button component={RouterLink} to="/contact" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>Request a quote</Button>
              <Button component={RouterLink} to="/about" variant="text">About me</Button>
            </Stack>
          </Stack>
          <Box sx={{ borderLeft: { md: "1px solid" }, borderTop: { xs: "1px solid", md: 0 }, borderColor: { xs: "divider", md: "divider" }, pl: { md: 4 }, pt: { xs: 3, md: 0 } }}>
            <Typography variant="h2" sx={{ fontSize: "1.85rem", mb: 2 }}>A careful final read</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>I look for spelling, grammar, punctuation and consistency issues before you submit or publish your work.</Typography>
            <Typography color="text.secondary">I work in Microsoft Word, using Track Changes and comments so you can review my suggestions.</Typography>
            <Box component="figure" sx={{ m: 0, mt: 3.5, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
              <Typography component="blockquote" sx={{ m: 0, mb: 1, fontFamily: EDITORIAL_FONT, fontStyle: "italic", fontSize: "2rem", color: "primary.main", lineHeight: 1.2 }}>“truly reliable”</Typography>
              <Typography component="figcaption" variant="caption" color="text.secondary">Helena S, client<br />University of Cambridge</Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>

    <Section id="services" title="How I can help" description="I proofread books, theses, journal articles, reports and specialist writing. I’ll discuss your brief with you before we agree the scope.">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: { xs: 3, md: 4 } }}>
        {[
          { title: "Spelling, grammar and punctuation", text: "I look for mistakes that interrupt your reader or obscure your meaning, from a misplaced apostrophe to an overlooked word." },
          { title: "Consistency throughout", text: "I check that spelling choices, capitalisation and punctuation are consistent. Let me know if your publisher or organisation has a style guide." },
          { title: "Theses and dissertations", text: "I draw on my experience of doctoral research when reading academic work. I’ll need your institution’s proofreading policy so we can agree what is permitted." },
        ].map(({ title, text }) => (
          <Box key={title} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 2.5 }}>
            <Typography variant="h3" sx={{ mb: 1.5 }}>{title}</Typography>
            <Typography color="text.secondary">{text}</Typography>
          </Box>
        ))}
      </Box>
      <Typography color="text.secondary" maxWidth={800}>
        Proofreading is a final check of your text. If your draft needs substantial rewriting or changes to its argument or structure, tell me about it so we can discuss whether proofreading is the right next step.
      </Typography>
    </Section>

    <Box component="section" aria-labelledby="research-title" sx={{ bgcolor: "background.paper", borderBlock: "1px solid", borderColor: "divider", py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.3fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 9 }, alignItems: "center" }}>
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="overline" color="text.secondary">Behind the proofreading</Typography>
            <Typography variant="h2" id="research-title">A background in close reading.</Typography>
            <Typography color="text.secondary">My doctoral research at Durham explored individualism and social utility, 1870–1914. Alongside my academic work, I write about novels and reading on Substack.</Typography>
            <Typography color="text.secondary">Having worked on a thesis myself, I understand the care that goes into a substantial piece of research and the importance of preserving the author’s meaning.</Typography>
            <Link component={RouterLink} to="/about">More about my background</Link>
          </Stack>
          <Box sx={{ borderLeft: "2px solid", borderColor: "primary.main", pl: { xs: 3, md: 4 }, py: 1 }}>
            <Typography variant="overline" color="text.secondary">Doctoral thesis · Durham University</Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2rem" }, fontWeight: 400, my: 2 }}>{DOCTORAL_THESIS.title}</Typography>
            <Link href={DOCTORAL_THESIS.url} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
              Read my doctoral thesis<ArrowOutwardRoundedIcon fontSize="inherit" />
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>

    <Section id="selected-writing" title="Notes on books & reading" description="I’m reading my way through the Modern Library Top 100 and writing about the novels along the way. Here are two pieces from the series.">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" }, gap: { xs: 3, md: 6 } }}>
        {SELECTED_WRITING.map(({ book, author, number, url }) => (
          <Box component="article" key={url} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 2.5, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <Typography variant="overline" color="text.secondary">Modern Library Top 100 · No. {number}</Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: "1.75rem", md: "2rem" }, fontWeight: 400, mt: 1.5, mb: 0.5 }}>
              <Link href={url} color="text.primary" underline="hover">{book}</Link>
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2.5 }}>On {author}</Typography>
            <Link href={url} aria-label={`Read my essay on ${book} on Substack`} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, mt: "auto" }}>
              Read my essay<ArrowOutwardRoundedIcon fontSize="inherit" />
            </Link>
          </Box>
        ))}
      </Box>
      <Link component={RouterLink} to="/blog" sx={{ alignSelf: "flex-start" }}>More of my writing</Link>
    </Section>

    <Section id="process" title="Working with me">
      <Box component="ol" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 4, listStyle: "none", p: 0, m: 0 }}>
        {[
          { title: "Tell me about your project", text: "Send me your document type, approximate word count and deadline. A short sample helps me understand the work." },
          { title: "Agree the details", text: "I’ll review your enquiry and discuss the scope, availability and fee with you before work begins." },
          { title: "Review my suggestions", text: "I return your Word document with tracked changes and comments. We can agree a style sheet if your project needs one." },
        ].map(({ title, text }, index) => (
          <Box component="li" key={title} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 2 }}>
            <Typography color="primary" sx={{ fontFamily: EDITORIAL_FONT, fontSize: "1.5rem", mb: 1 }}>{String(index + 1).padStart(2, "0")}</Typography>
            <Typography variant="h3" gutterBottom>{title}</Typography>
            <Typography color="text.secondary">{text}</Typography>
          </Box>
        ))}
      </Box>
    </Section>

    <Container maxWidth="lg" sx={{ pb: 4 }}>
      <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: { xs: 4, md: 5 } }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} gap={3}>
          <Box>
            <Typography variant="h2" gutterBottom>Tell me what you’re working on.</Typography>
            <Typography color="text.secondary">I’ll help you work out whether my proofreading service suits your project.</Typography>
          </Box>
          <Button component={RouterLink} to="/contact" variant="contained" sx={{ flexShrink: 0 }}>Request a quote</Button>
        </Stack>
      </Box>
    </Container>
  </>
);
