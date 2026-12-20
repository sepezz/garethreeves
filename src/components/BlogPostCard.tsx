import { useState } from "react";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { Box, Chip, Link, Stack, Typography } from "@mui/material";
import { ContentPanel } from "./ContentPanel";
import type { BlogPost } from "../lib/substack";

export const BlogPostCard = ({ title, excerpt, url, publishedAt, publishedLabel, tags, imageUrl }: BlogPost): JSX.Element => {
  const [source, setSource] = useState("resized");
  const age = Date.now() - new Date(publishedAt).getTime();
  const isNew = age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
  return (
    <ContentPanel sx={{ height: "100%", gap: 2 }}>
      {imageUrl && source !== "hidden" && <Box component="img"
        src={imageUrl}
        srcSet={source === "resized" ? [320, 640, 960].map(width =>
          "/.netlify/images?url=" + encodeURIComponent(imageUrl) + "&w=" + width + " " + width + "w"
        ).join(", ") : undefined}
        sizes="(min-width: 1200px) 320px, (min-width: 600px) 45vw, 85vw"
        alt="" loading="lazy" decoding="async"
        onError={() => setSource(source === "resized" ? "original" : "hidden")}
        sx={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain", bgcolor: "background.default", borderRadius: 1.5 }} />}
      <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
        {isNew && <Chip label="New" size="small" />}
        {publishedLabel && <Typography component="time" dateTime={publishedAt} variant="caption" color="text.secondary">{publishedLabel}</Typography>}
      </Stack>
      <Typography variant="h3" component="h2"><Link href={url} color="text.primary" underline="hover">{title}</Link></Typography>
      {excerpt && <Typography color="text.secondary">{excerpt}</Typography>}
      {tags.length > 0 && <Stack direction="row" gap={1} flexWrap="wrap">{tags.map((tag) => <Chip key={tag} label={tag} size="small" />)}</Stack>}
      <Link href={url} aria-label={`Read on Substack, “${title}”`} sx={{ mt: "auto", display: "inline-flex", alignItems: "center", gap: 0.5 }}>
        Read on Substack<ArrowOutwardRoundedIcon fontSize="inherit" />
      </Link>
    </ContentPanel>
  );
};
