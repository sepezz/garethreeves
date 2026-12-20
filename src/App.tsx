import { useEffect, useMemo, useState } from "react";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import { Box, Container, CssBaseline, GlobalStyles, Link, Stack, ThemeProvider, Typography, useMediaQuery } from "@mui/material";
import { Link as RouterLink, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import { RouteEffects } from "./components/RouteEffects";
import { ContactProvider } from "./components/ContactProvider";
import { AppearanceControl } from "./components/AppearanceControl";
import { ResourcesPage, GuidePage, ChecklistPage } from "./pages/ResourcesPage";
import { guides, checklistPath, resourcePath } from "./constants/resources";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { services } from "./constants/services";
import { ServicePage } from "./pages/ServicePage";
import { ServicesPage } from "./pages/ServicesPage";
import { HomePage } from "./pages/HomePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CONTACT_EMAIL } from "./constants/site";
import { readThemePreference, saveThemePreference, type ThemePreference } from "./lib/preferences";
import { EDITORIAL_FONT, getTheme } from "./theme";

export const CopyrightYear = (): JSX.Element => {
  // Start with the year from this document, even if the browser is in a new year.
  const [year, setYear] = useState(() => {
    const initial = typeof document !== "undefined" && document.getElementById("root")?.dataset.year;
    return initial || String(new Date().getFullYear());
  });
  useEffect(() => {
    let timer: number;
    const update = (): void => {
      const now = new Date();
      setYear(String(now.getFullYear()));
      const next = new Date(now.getFullYear() + 1, 0, 1);
      window.clearTimeout(timer);
      timer = window.setTimeout(update, Math.min(next.getTime() - now.getTime(), 86400000));
    };
    update();
    window.addEventListener("pageshow", update);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", update);
    };
  }, []);
  return <>{year}</>;
};

const App = (): JSX.Element => {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [preference, setPreference] = useState<ThemePreference>("system");
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  useEffect(() => setPreference(readThemePreference()), []);
  const mode = preference === "system" ? (systemDark ? "dark" : "light") : preference;
  const theme = useMemo(() => getTheme(mode), [mode]);
  const changePreference = (next: ThemePreference): void => {
    setPreference(next);
    saveThemePreference(next);
  };
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{
        html: { scrollPaddingTop: "116px" },
        body: { minWidth: 280 },
        a: { textUnderlineOffset: "0.2em" },
        ":focus-visible, .MuiButtonBase-root:focus-visible": { outline: "3px solid", outlineColor: theme.palette.primary.main, outlineOffset: 4 },
        "#main-content:focus, section[tabindex]:focus": { outline: "none" },
        "::selection": { backgroundColor: mode === "light" ? "#d9ddd7" : "#43564a" },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": { animationDuration: "0.01ms !important", animationIterationCount: "1 !important", transitionDuration: "0.01ms !important", scrollBehavior: "auto !important" },
        },
      }} />
      <Link href="#main-content" sx={{
        position: "fixed", left: 16, top: -100, zIndex: 2000, p: 1.5,
        bgcolor: "background.paper", color: "text.primary", borderRadius: 1,
        "&:focus": { top: 12 },
      }}>Skip to content</Link>
      <Header ready={ready} />
      <RouteEffects />
      <ContactProvider>
        <Box component="main" id="main-content" tabIndex={-1} sx={{ minHeight: "60vh" }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/" element={<ServicesPage />} />
            {services.map(service => (
              <Route key={service.path} path={service.path} element={<ServicePage service={service} />} />
            ))}
            <Route path={resourcePath} element={<ResourcesPage />} />
            <Route path={checklistPath} element={<ChecklistPage />} />
            {guides.map(guide => <Route key={guide.path} path={guide.path} element={<GuidePage guide={guide} />} />)}
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/blog/" element={<BlogPage />} />
            <Route path="/contact/" element={<ContactPage />} />
            <Route path="/privacy/" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Box>
      </ContactProvider>
      <Box component="footer" sx={{ borderTop: "1px solid", borderColor: "divider", mt: 4, py: 4 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={3}>
            <Stack spacing={0.5}>
              <Typography sx={{ fontFamily: EDITORIAL_FONT, fontSize: "1.5rem", fontWeight: 500 }}>Gareth Reeves Editorial</Typography>
              <Typography variant="body2" color="text.secondary">Academic proofreading · Cambridge</Typography>
              <Link href={`mailto:${CONTACT_EMAIL}`} sx={{ overflowWrap: "anywhere" }}>{CONTACT_EMAIL}</Link>
            </Stack>
            <Stack component="nav" aria-label="Footer" direction="row" gap={3} alignItems="flex-start" flexWrap="wrap">
              <Link component={RouterLink} to="/services/">Services</Link>
              <Link component={RouterLink} to={resourcePath}>Resources</Link>
              <Link component={RouterLink} to="/about/">About me</Link>
              <Link component={RouterLink} to="/blog/">My writing</Link>
              <Link component={RouterLink} to="/contact/">Contact</Link>
              <Link component={RouterLink} to="/privacy/">Privacy</Link>
            </Stack>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "center" }} gap={2} sx={{ mt: 4, pt: 2.5, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="caption" color="text.secondary">
              © <CopyrightYear /> Gareth Reeves. Site by <Link href="mailto:richard@hanney.xyz" color="inherit">Richard Hanney</Link>.
            </Typography>
            {ready && <AppearanceControl preference={preference} onPreferenceChange={changePreference} />}
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
};
export default App;
