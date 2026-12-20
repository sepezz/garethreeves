import { Container, Link, Stack, Typography } from "@mui/material";
import { PageIntro } from "../components/PageIntro";
import { CONTACT_EMAIL } from "../constants/site";

export const PrivacyPage = (): JSX.Element => (
  <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
    <Stack spacing={3} maxWidth={740}>
      <PageIntro title="Your information">
        <Typography color="text.secondary">This notice explains how I use information sent to Gareth Reeves Editorial. You can contact me at <Link href={`mailto:${CONTACT_EMAIL}`} sx={{ overflowWrap: "anywhere" }}>{CONTACT_EMAIL}</Link>.</Typography>
      </PageIntro>
      <Typography variant="h2">Enquiries and writing samples</Typography>
      <Typography>When you contact me, I receive the details you choose to send: your name, email address, project information and any writing sample. I use these to reply, assess the work and prepare a quote. Please send only what is needed to discuss your project.</Typography>
      <Typography>When you ask for a quote, I use those details to take steps towards a possible contract with you. I also use relevant correspondence to administer my business and keep records of work we agree, including records I need to retain to meet legal obligations.</Typography>
      <Typography variant="h2">Service providers</Typography>
      <Typography>This website uses Netlify to host the site and process contact forms. Your form submission passes to Netlify and can be stored in its form service. If you email me, your message is handled by the email services used to send and receive it.</Typography>
      <Typography>These providers may process information outside the UK. You can read about Netlify’s processing and safeguards in its <Link href="https://www.netlify.com/privacy/">privacy notice</Link> and <Link href="https://www.netlify.com/pdf/netlify-dpa.pdf">data processing agreement (PDF)</Link>. Microsoft’s <Link href="https://www.microsoft.com/en-gb/privacy/privacystatement">privacy statement</Link> explains its email services.</Typography>
      <Typography variant="h2">How long information is needed</Typography>
      <Typography>The relevant retention period depends on whether an enquiry leads to work, whether the correspondence is still needed to deal with that work, and any record-keeping obligations. Contact me if you would like to ask about retention or request deletion of an enquiry or sample.</Typography>
      <Typography variant="h2">Your choices and rights</Typography>
      <Typography>You can ask to access or correct your information, request its deletion or restriction, or object to processing where those rights apply. You may also have a right to receive information in a portable format. Contact me using the email address above. You can raise concerns with the <Link href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</Link>.</Typography>
      <Typography variant="h2">Using this website</Typography>
      <Typography>I store your appearance choice on your device only when you select light or dark mode. Choose System to remove that saved preference. An unfinished enquiry is kept in memory while you move between pages; it is not saved in browser storage and is lost when you reload or close the page.</Typography>
      <Typography>The writing page uses images from Substack, resized by Netlify when available. Your browser may load images directly from Substack if resizing fails. Following a link to Substack or another website takes you to that provider’s site and privacy practices.</Typography>
    </Stack>
  </Container>
);
