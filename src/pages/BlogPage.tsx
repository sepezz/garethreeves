import { Component, type ReactNode, lazy, Suspense, useEffect, useState } from "react";
import { Button, Container, Link, Stack, Typography } from "@mui/material";
import { PUBLICATION_URL } from "../constants/site";
import { PageIntro } from "../components/PageIntro";
import { SELECTED_WRITING } from "../constants/writing";

const selected = (
  <Stack spacing={1.5}>
    <Typography variant="h2">Selected essays</Typography>
    {SELECTED_WRITING.map(({ book, url }) => <Link key={url} href={url}>{book}</Link>)}
  </Stack>
);

class FeedBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? selected : this.props.children; }
}

const BlogFeed = lazy(() => import("../components/BlogFeed"));
export const BlogPage = (): JSX.Element => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={4}>
        <PageIntro title="My writing">
          <Typography color="text.secondary">I write about books and reading on Substack. Browse my latest posts below, or visit my publication for the full archive.</Typography>
          <Button component="a" href={PUBLICATION_URL + "/archive"} variant="outlined" sx={{ alignSelf: "flex-start" }}>Read my writing on Substack</Button>
        </PageIntro>
        <FeedBoundary>
          {mounted ? <Suspense fallback={selected}><BlogFeed fallback={selected} /></Suspense> : selected}
        </FeedBoundary>
      </Stack>
    </Container>
  );
};
