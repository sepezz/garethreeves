import { Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { CiepMembershipPanel } from "../components/CiepMembershipPanel";
import { PageIntro } from "../components/PageIntro";
import { DOCTORAL_THESIS } from "../constants/writing";

export const AboutPage = (): JSX.Element => (
  <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
    <Stack spacing={4}>
      <PageIntro eyebrow="About me" title="I’m Gareth Reeves.">
        <Typography color="text.secondary">I have a PhD in English literature from Durham University. I’m based in Cambridge and proofread <Link component={RouterLink} to="/services/academic-proofreading/">academic work</Link> and books for researchers and authors across the UK.</Typography>
      </PageIntro>
      <Stack spacing={2} maxWidth={720}>
        <Typography variant="h2">From research to proofreading</Typography>
        <Typography>My doctoral thesis, <Link href={DOCTORAL_THESIS.url}><em>{DOCTORAL_THESIS.title}</em></Link>, grew out of my interest in the relationship between the individual and society.</Typography>
        <Typography>One of the difficulties of reading your own work is that you know what you meant to say. A sentence that seems perfectly clear to you may leave a reader wondering which of two interpretations you intended. That’s the sort of question I’ll raise in a comment.</Typography>
        <Typography>I’ve completed the Chartered Institute of Editing and Proofreading’s <em>Proofreading Theses and Dissertations</em> course. For <Link component={RouterLink} to="/services/thesis-and-dissertation-proofreading/">thesis and dissertation proofreading</Link>, I’ll go through your university’s guidance with you before we agree what I can check.</Typography>
        <Typography>I use Track Changes and comments in Microsoft Word so you can review each suggestion. For specialist material, I’ll look at your brief and a sample before agreeing whether I can help.</Typography>
      </Stack>
      <CiepMembershipPanel />
      <Stack spacing={1.5}>
        <Typography variant="h2">My writing</Typography>
        <Typography color="text.secondary">On Substack, I’m reading my way through the Modern Library Top 100 and writing about the novels along the way.</Typography>
        <Stack direction={{ xs: "column", sm: "row" }} gap={2} alignItems="flex-start">
          <Link component={RouterLink} to="/blog/">Read my writing</Link>
          <Link href="https://www.linkedin.com/in/gareth-reeves-phd-63415128/">My LinkedIn profile</Link>
          <Link href="https://x.com/GarethReeves4">Find me on X</Link>
        </Stack>
      </Stack>
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h2">Have a project in mind?</Typography>
        <Typography color="text.secondary">Tell me about your writing and when you need it. I’ll review your enquiry and discuss the next steps with you.</Typography>
        <Button component={RouterLink} to="/contact/" variant="contained">Request a quote</Button>
      </Stack>
    </Stack>
  </Container>
);
