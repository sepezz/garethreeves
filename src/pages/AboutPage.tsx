import { Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { CiepMembershipPanel } from "../components/CiepMembershipPanel";
import { PageIntro } from "../components/PageIntro";
import { DOCTORAL_THESIS } from "../constants/writing";

export const AboutPage = (): JSX.Element => (
  <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
    <Stack spacing={4}>
      <PageIntro eyebrow="About me" title="I’m Gareth Reeves.">
        <Typography color="text.secondary">I’m a freelance proofreader based in Cambridge, with a PhD in English literature.</Typography>
      </PageIntro>
      <Stack spacing={2} maxWidth={720}>
        <Typography>I know how much thought goes into a piece of writing. My role is to give it a careful final read, identifying errors and inconsistencies while respecting what you want to say.</Typography>
        <Typography>My background in English literature gives me a close interest in language and the ways writers use it. My own doctoral research also gives me an understanding of the work involved in preparing a thesis.</Typography>
        <Typography>I use Track Changes and comments in Microsoft Word to make my suggestions clear. Before I begin, I discuss your requirements with you, including any style guide or institutional policy I need to follow.</Typography>
        <Typography>For specialist material, I’ll look at your brief and a sample before agreeing whether I can help.</Typography>
      </Stack>
      <Stack spacing={1.5}>
        <Typography variant="h2">My research and writing</Typography>
        <Typography color="text.secondary">My doctoral thesis at Durham University, <em>{DOCTORAL_THESIS.title}</em>, explores individualism and social utility in this period.</Typography>
        <Typography color="text.secondary">On Substack, I’m reading my way through the Modern Library Top 100 and writing about the novels along the way.</Typography>
        <Stack direction={{ xs: "column", sm: "row" }} gap={2} alignItems="flex-start">
          <Link href={DOCTORAL_THESIS.url}>Read my doctoral thesis</Link>
          <Link component={RouterLink} to="/blog">Read my writing</Link>
          <Link href="https://www.linkedin.com/in/gareth-reeves-phd-63415128/">My LinkedIn profile</Link>
          <Link href="https://x.com/GarethReeves4">Find me on X</Link>
        </Stack>
      </Stack>
      <CiepMembershipPanel />
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h2">Have a project in mind?</Typography>
        <Typography color="text.secondary">Tell me about your writing and when you need it. I’ll review your enquiry and discuss the next steps with you.</Typography>
        <Button component={RouterLink} to="/contact" variant="contained">Request a quote</Button>
      </Stack>
    </Stack>
  </Container>
);
