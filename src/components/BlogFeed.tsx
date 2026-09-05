import { useEffect, useState } from "react";
import { Box, Button, Link, Stack, Typography } from "@mui/material";
import { PUBLICATION_URL } from "../constants/site";
import { fetchSubstackPosts, type BlogPost } from "../lib/substack";
import { BlogPostCard } from "./BlogPostCard";

const BlogFeed = (): JSX.Element => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [visible, setVisible] = useState(6);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailed(false);
    fetchSubstackPosts(undefined, undefined, controller.signal)
      .then((next) => { if (!controller.signal.aborted) setPosts(next); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);
  if (loading) return <Typography role="status" color="text.secondary">Loading my latest posts…</Typography>;
  if (failed) return <Stack spacing={2} alignItems="flex-start">
    <Typography role="status">My latest posts couldn’t be loaded. You can still <Link href={PUBLICATION_URL}>read my writing on Substack</Link>.</Typography>
    <Button variant="outlined" onClick={() => setAttempt((n) => n + 1)}>Try again</Button>
  </Stack>;
  if (!posts.length) return <Typography role="status" color="text.secondary">There are no recent posts to show here. You can <Link href={PUBLICATION_URL}>visit my Substack archive</Link>.</Typography>;
  return <Stack spacing={3}>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }, gap: 3 }}>
      {posts.slice(0, visible).map((post) => <BlogPostCard key={post.url} {...post} />)}
    </Box>
    <Typography role="status" variant="body2" color="text.secondary">Showing {Math.min(visible, posts.length)} of {posts.length} recent posts.</Typography>
    {visible < posts.length && <Button onClick={() => setVisible((n) => n + 6)} variant="outlined" sx={{ alignSelf: "flex-start" }}>Show more posts</Button>}
    <Link href={PUBLICATION_URL + "/archive"} sx={{ alignSelf: "flex-start" }}>Browse my full archive on Substack</Link>
  </Stack>;
};
export default BlogFeed;
