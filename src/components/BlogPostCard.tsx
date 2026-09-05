import { useState } from "react";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { Box, Chip, Link, Stack, Typography } from "@mui/material";
import { ContentPanel } from "./ContentPanel";
import type { BlogPost } from "../lib/substack";

export const BlogPostCard = ({ title, excerpt, url, publishedAt, publishedLabel, tags, imageUrl, accessLevel }: BlogPost): JSX.Element => {
  const [imageFailed, setImageFailed] = useState(false);
  const age = Date.now() - new Date(publishedAt).getTime();
  const isNew = age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
  const label = accessLevel === "paid" ? "Subscription" : accessLevel === "free" ? "Free" : null;
  return (
    <ContentPanel sx={{ height: "100%", gap: 2 }}>
      {imageUrl && !imageFailed && <Box component="img" src={imageUrl} alt="" loading="lazy" decoding="async" onError={() => setImageFailed(true)}
        sx={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 1.5 }} />}
      <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
        {isNew && <Chip label="New" size="small" />}
        {label && <Chip label={label} size="small" variant="outlined" />}
        {publishedLabel && <Typography component="time" dateTime={publishedAt} variant="caption" color="text.secondary">{publishedLabel}</Typography>}
      </Stack>
      <Typography variant="h3" component="h2"><Link href={url} color="text.primary" underline="hover">{title}</Link></Typography>
      {excerpt && <Typography color="text.secondary" sx={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 4, overflow: "hidden" }}>{excerpt}</Typography>}
      {tags.length > 0 && <Stack direction="row" gap={1} flexWrap="wrap">{tags.map((tag) => <Chip key={tag} label={tag} size="small" />)}</Stack>}
      <Link href={url} aria-label={`Read “${title}” on Substack`} sx={{ mt: "auto", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
        Read on Substack<ArrowOutwardRoundedIcon fontSize="inherit" />
      </Link>
    </ContentPanel>
  );
};
