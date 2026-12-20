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
              Proofreading for theses, journal articles and <Box component="span" sx={{ fontStyle: "italic", color: "primary.main" }}>books</Box>
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 560, fontSize: "1.0625rem" }}>
              I’m Gareth Reeves, a freelance proofreader with a PhD in English literature from Durham University.
              I work with researchers and authors across the UK as they prepare their writing for submission or publication.
            </Typography>
            <Stack direction="row" gap={1.5} alignItems="center" flexWrap="wrap">
              <Button component={RouterLink} to="/contact/" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>Request a quote</Button>
              <Button component={RouterLink} to="/services/" variant="text">View services</Button>
            </Stack>
          </Stack>
          <Box sx={{ borderLeft: { md: "1px solid" }, borderTop: { xs: "1px solid", md: 0 }, borderColor: { xs: "divider", md: "divider" }, pl: { md: 4 }, pt: { xs: 3, md: 0 } }}>
            <Typography variant="h2" sx={{ fontSize: "1.85rem", mb: 2 }}>A careful final read</Typography>
            <Typography color="text.secondary">I take care to preserve your meaning and your voice. If a passage could be read in two ways, I’ll flag it and leave the choice of wording to you.</Typography>
            <Box component="figure" sx={{ m: 0, mt: 3.5, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
              <Typography component="blockquote" sx={{ m: 0, mb: 1, fontFamily: EDITORIAL_FONT, fontStyle: "italic", fontSize: "2rem", color: "primary.main", lineHeight: 1.2 }}>“truly reliable”</Typography>
              <Typography component="figcaption" variant="caption" color="text.secondary">Helena S, client<br />University of Cambridge</Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" aria-labelledby="research-title" sx={{ borderBottom: "1px solid", borderColor: "divider", py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.3fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 9 }, alignItems: "center" }}>
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="overline" color="text.secondary">Behind the proofreading</Typography>
            <Typography variant="h2" id="research-title">A background in close reading.</Typography>
            <Typography color="text.secondary">Writing a doctoral thesis taught me how easy it is to lose sight of the details when you’re revising a long argument. A chapter moves, for instance, and a reference to it three chapters later still points to the old number.</Typography>
            <Typography color="text.secondary">I’ve completed the Chartered Institute of Editing and Proofreading’s <em>Proofreading Theses and Dissertations</em> course. You can read more about how I approach <Link component={RouterLink} to="/services/thesis-and-dissertation-proofreading/">theses and dissertations</Link>, <Link component={RouterLink} to="/services/journal-article-proofreading/">journal articles</Link> and <Link component={RouterLink} to="/services/book-proofreading/">books</Link>.</Typography>
            <Link component={RouterLink} to="/about/">More about my background</Link>
            <Link component={RouterLink} to="/resources/">Proofreading guides and thesis checklist</Link>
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
      <Link component={RouterLink} to="/blog/" sx={{ alignSelf: "flex-start" }}>More of my writing</Link>
    </Section>
  </>
);
