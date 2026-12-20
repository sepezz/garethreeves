import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Link, Stack, Typography } from "@mui/material";
import { CONTACT_EMAIL } from "../constants/site";
import { ContactForm } from "../components/ContactForm";
import { PageIntro } from "../components/PageIntro";

export const ContactPage = (): JSX.Element => (
  <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, .85fr) minmax(0, 1.3fr)" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
      <Stack spacing={3}>
        <PageIntro eyebrow="Contact" title="Tell me about your project.">
          <Typography color="text.secondary">I’m based in Cambridge and work with writers throughout the UK. Let me know what you’re writing, its approximate length and when you need it. I’ll review your brief, check my availability and discuss a fee with you.</Typography>
        </PageIntro>
        <Typography color="text.secondary">A short, anonymised sample is optional. You can paste it into the form or email it as an attachment.</Typography>
        <Typography color="text.secondary">For a thesis or dissertation, paste a link to your institution’s proofreading policy in the project box.</Typography>
        <Link component={RouterLink} to="/services/#questions">Questions about fees or turnaround?</Link>
        <Box><Typography variant="body2" color="text.secondary" gutterBottom>Prefer email?</Typography><Link href={`mailto:${CONTACT_EMAIL}`} sx={{ overflowWrap: "anywhere" }}>{CONTACT_EMAIL}</Link></Box>
      </Stack>
      <ContactForm />
    </Box>
  </Container>
);
