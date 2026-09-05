import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";
export const PageIntro = ({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }): JSX.Element => (
  <Stack spacing={2} maxWidth={720}>
    {eyebrow && <Typography variant="overline" color="text.secondary">{eyebrow}</Typography>}
    <Typography variant="h1">{title}</Typography>
    {children}
  </Stack>
);
