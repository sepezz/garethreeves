import { useEffect, useState } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { AppBar, Box, Button, Container, Drawer, IconButton, Link, List, ListItemButton, ListItemText, MenuItem, Stack, TextField, Toolbar } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import type { ThemePreference } from "../lib/preferences";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/#services" },
  { label: "About me", to: "/about" },
  { label: "My writing", to: "/blog" },
];
type HeaderProps = { preference: ThemePreference; onPreferenceChange: (value: ThemePreference) => void };

export const Header = ({ preference, onPreferenceChange }: HeaderProps): JSX.Element => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.key]);
  const isCurrent = (to: string): boolean => `${location.pathname}${location.hash}` === to;
  const appearance = (id: string): JSX.Element => (
    <TextField select id={id} label="Appearance" value={preference} size="small"
      onChange={(event) => onPreferenceChange(event.target.value as ThemePreference)} sx={{ minWidth: 115, width: "auto" }}>
      <MenuItem value="system">System</MenuItem>
      <MenuItem value="light">Light</MenuItem>
      <MenuItem value="dark">Dark</MenuItem>
    </TextField>
  );
  return (
    <AppBar position="sticky" elevation={0} color="transparent" sx={{ bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 72, md: 80 }, gap: 2, justifyContent: "space-between" }}>
          <Link component={RouterLink} to="/" underline="none" color="text.primary"
            sx={{ fontWeight: 600, fontSize: { xs: "1.1rem", sm: "1.2rem" }, letterSpacing: "-0.035em", lineHeight: 1.2 }}>
            Gareth Reeves Editorial
          </Link>
          <Stack direction="row" gap={1.5} alignItems="center" sx={{ display: { xs: "none", lg: "flex" } }}>
            <Stack component="nav" aria-label="Main" direction="row" gap={0.25}>
              {navItems.map(({ label, to }) => <Button key={to} component={RouterLink} to={to} color="inherit"
                aria-current={isCurrent(to) ? (to.includes("#") ? "location" : "page") : undefined}
                sx={{ minWidth: "auto", px: 1.25, color: isCurrent(to) ? "text.primary" : "text.secondary", textDecoration: isCurrent(to) ? "underline" : "none", textUnderlineOffset: 6 }}>
                {label}
              </Button>)}
            </Stack>
            {appearance("desktop-appearance")}
            <Button component={RouterLink} to="/contact" variant="contained" aria-current={location.pathname === "/contact" ? "page" : undefined}>Request a quote</Button>
          </Stack>
          <IconButton onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}
            sx={{ display: { lg: "none" }, flexShrink: 0, width: 44, height: 44 }}><MenuRoundedIcon /></IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: "min(320px, 90vw)", p: 2 } }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton onClick={() => setOpen(false)} aria-label="Close navigation" sx={{ width: 44, height: 44 }}><CloseRoundedIcon /></IconButton>
        </Box>
        <Box component="nav" id="mobile-navigation" aria-label="Main">
          <List>
            {navItems.map(({ label, to }) => <ListItemButton key={to} component={RouterLink} to={to} onClick={() => setOpen(false)} selected={isCurrent(to)}
              aria-current={isCurrent(to) ? (to.includes("#") ? "location" : "page") : undefined} sx={{ borderRadius: 1 }}>
              <ListItemText primary={label} />
            </ListItemButton>)}
          </List>
          <Button component={RouterLink} to="/contact" onClick={() => setOpen(false)} variant="contained" fullWidth sx={{ mb: 3 }}>Request a quote</Button>
        </Box>
        {appearance("mobile-appearance")}
      </Drawer>
    </AppBar>
  );
};
