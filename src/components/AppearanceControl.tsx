import { Box, Stack, Typography } from "@mui/material";
import type { ThemePreference } from "../lib/preferences";

type AppearanceControlProps = {
  preference: ThemePreference;
  onPreferenceChange: (value: ThemePreference) => void;
};

export const AppearanceControl = ({ preference, onPreferenceChange }: AppearanceControlProps): JSX.Element => (
  <Stack direction="row" alignItems="center" gap={1.5}>
    <Typography component="label" htmlFor="footer-appearance" variant="caption" color="text.secondary">Appearance</Typography>
    <Box component="select" id="footer-appearance" value={preference}
      onChange={(event) => onPreferenceChange(event.target.value as ThemePreference)}
      sx={{ font: "inherit", fontSize: "0.875rem", color: "text.primary", bgcolor: "background.default", border: "1px solid", borderColor: "divider", borderRadius: 1, py: 1, pl: 1, pr: 0.5, minHeight: 44, cursor: "pointer" }}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </Box>
  </Stack>
);
