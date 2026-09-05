import { Box, Container, Link, Stack, Typography } from "@mui/material";
import { CONTACT_EMAIL } from "../constants/site";
import { ContactForm } from "../components/ContactForm";
import { PageIntro } from "../components/PageIntro";

export const ContactPage = (): JSX.Element => (
  <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, .85fr) minmax(0, 1.3fr)" }, gap: { xs: 4, md: 7 }, alignItems: "start" }}>
      <Stack spacing={3}>
        <PageIntro eyebrow="Contact" title="Tell me about your project.">
          <Typography color="text.secondary">Send me a few details and I’ll discuss how I can help, my availability and a quote for the work.</Typography>
        </PageIntro>
        <Typography color="text.secondary">A sample of around 500 words helps me understand your writing. You can paste it into the form, or email me if you prefer to send an attachment.</Typography>
        <Typography color="text.secondary">For a thesis or dissertation, please include a link to your institution’s proofreading policy.</Typography>
        <Box><Typography variant="body2" color="text.secondary" gutterBottom>Prefer email?</Typography><Link href={`mailto:${CONTACT_EMAIL}`} sx={{ overflowWrap: "anywhere" }}>{CONTACT_EMAIL}</Link></Box>
      </Stack>
      <ContactForm />
    </Box>
  </Container>
);
