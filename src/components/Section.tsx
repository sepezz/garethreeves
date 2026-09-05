import type { ReactNode } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
type SectionProps = { id?: string; title: string; description?: string; children: ReactNode };
export const Section = ({ id, title, description, children }: SectionProps): JSX.Element => (
  <Box component="section" id={id} tabIndex={id ? -1 : undefined} aria-labelledby={id ? id + "-title" : undefined}
    sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 16 }}>
    <Container maxWidth="lg">
      <Stack spacing={3.5}>
        <Stack spacing={1.5} maxWidth={760}>
          <Typography variant="h2" id={id ? id + "-title" : undefined}>{title}</Typography>
          {description && <Typography color="text.secondary">{description}</Typography>}
        </Stack>
        {children}
      </Stack>
    </Container>
  </Box>
);
