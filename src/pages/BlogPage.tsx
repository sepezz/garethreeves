import { lazy, Suspense, useEffect, useState } from "react";
import { Button, Container, Stack, Typography } from "@mui/material";
import { PUBLICATION_URL } from "../constants/site";
import { PageIntro } from "../components/PageIntro";
const BlogFeed = lazy(() => import("../components/BlogFeed"));
export const BlogPage = (): JSX.Element => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const loading = <Typography role="status" color="text.secondary">Loading my latest posts…</Typography>;
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={4}>
        <PageIntro title="My writing">
          <Typography color="text.secondary">I write about books and reading on Substack. Browse my latest posts below, or visit my publication for the full archive.</Typography>
          <Button component="a" href={PUBLICATION_URL} variant="outlined" sx={{ alignSelf: "flex-start" }}>Read my writing on Substack</Button>
        </PageIntro>
        {mounted ? <Suspense fallback={loading}><BlogFeed /></Suspense> : loading}
      </Stack>
    </Container>
  );
};
