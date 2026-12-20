import { useEffect, useState } from "react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { AppBar, Box, Button, Container, Drawer, IconButton, Link, List, ListItemButton, ListItemText, Stack, Toolbar } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { EDITORIAL_FONT } from "../theme";
import { pagePath } from "../constants/site";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services/" },
  { label: "About me", to: "/about/" },
  { label: "My writing", to: "/blog/" },
];
export const Header = ({ ready }: { ready: boolean }): JSX.Element => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.key]);
  const path = pagePath(location.pathname);
  const isCurrent = (to: string): boolean => path === to || (to === "/services/" && path.startsWith(to));
  const current = (to: string) => isCurrent(to) ? (path === to ? "page" : "location") : undefined;
  return (
    <AppBar position="sticky" elevation={0} color="transparent" sx={{ bgcolor: "background.paper", borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 80, md: 96 }, gap: 2, justifyContent: "space-between" }}>
          <Link component={RouterLink} to="/" underline="none" color="text.primary"
            sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0.5 }}>
            <Box component="span" sx={{ fontFamily: EDITORIAL_FONT, fontWeight: 500, fontSize: { xs: "1.65rem", sm: "1.85rem" }, letterSpacing: "-0.035em", lineHeight: 1 }}>Gareth Reeves</Box>
            {/* Align the visible edge of the E with the curved G at each name size. */}
            <Box component="span" sx={{ paddingInlineStart: { xs: "0.0234375rem", sm: "0.03125rem" }, fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "text.secondary" }}>Editorial</Box>
          </Link>
          <Stack direction="row" gap={1.5} alignItems="center" sx={{ display: { xs: "none", md: "flex" } }}>
            <Stack component="nav" aria-label="Main" direction="row" gap={0.25}>
              {navItems.map(({ label, to }) => <Button key={to} component={RouterLink} to={to} color="inherit"
                aria-current={current(to)}
                sx={{ minWidth: "auto", px: 1.25, color: isCurrent(to) ? "text.primary" : "text.secondary", textDecoration: isCurrent(to) ? "underline" : "none", textUnderlineOffset: 6 }}>
                {label}
              </Button>)}
            </Stack>
            <Button component={RouterLink} to="/contact/" variant="contained" aria-current={path === "/contact/" ? "page" : undefined}>Request a quote</Button>
          </Stack>
          {ready && <IconButton onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}
            sx={{ display: { md: "none" }, flexShrink: 0, width: 44, height: 44 }}><MenuRoundedIcon /></IconButton>}
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: "min(320px, 90vw)", p: 2 } }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton onClick={() => setOpen(false)} aria-label="Close navigation" sx={{ width: 44, height: 44 }}><CloseRoundedIcon /></IconButton>
        </Box>
        <Box component="nav" id="mobile-navigation" aria-label="Main">
          <List component="div">
            {navItems.map(({ label, to }) => <ListItemButton key={to} component={RouterLink} to={to} onClick={() => setOpen(false)} selected={isCurrent(to)}
              aria-current={current(to)} sx={{ borderRadius: 1 }}>
              <ListItemText primary={label} />
            </ListItemButton>)}
          </List>
          <Button component={RouterLink} to="/contact/" onClick={() => setOpen(false)} variant="contained" fullWidth sx={{ mb: 3 }}>Request a quote</Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};
