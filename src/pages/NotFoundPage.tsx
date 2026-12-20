import { Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";
export const NotFoundPage = (): JSX.Element => (
  <Container maxWidth="md" sx={{ py: 8 }}>
    <Stack spacing={3} alignItems="flex-start">
      <PageIntro eyebrow="Page not found" title="I can’t find that page.">
        <Typography color="text.secondary">The address may have changed. You can explore my proofreading services or get in touch about your project.</Typography>
      </PageIntro>
      <Button component={RouterLink} to="/" variant="contained">Back to home</Button>
      <Button component={RouterLink} to="/contact/">Contact me</Button>
    </Stack>
  </Container>
);
