import { Box, Breadcrumbs, Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { guidesFor, checklistPath } from "../constants/resources";
import { breadcrumbsFor, services, type Service } from "../constants/services";

export const ServicePage = ({ service }: { service: Service }): JSX.Element => (
  <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
    <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 4, fontSize: "0.9rem" }}>
      {breadcrumbsFor(service).map(({ name, path }) => path === service.path
        ? <Box component="span" key={path} aria-current="page">{name}</Box>
        : <Link key={path} component={RouterLink} to={path}>{name}</Link>)}
    </Breadcrumbs>
    <Typography variant="h1" sx={{ maxWidth: 900, textWrap: "balance", fontSize: "clamp(2.15rem, 5vw, 4.25rem)" }}>
      {service.name}
    </Typography>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 2fr) minmax(0, 1fr)" }, gap: { xs: 5, md: 9 }, mt: 3 }}>
      <Stack spacing={4}>
        <Typography color="text.secondary" sx={{ fontSize: "1.125rem" }}>{service.intro}</Typography>
        {service.sections.map(({ heading, text }) => (
          <Stack key={heading} spacing={1}>
            <Typography variant="h2" sx={{ fontSize: "2rem" }}>{heading}</Typography>
            <Typography>{text}</Typography>
          </Stack>
        ))}
      </Stack>
      <Stack component="aside" alignItems="flex-start" spacing={2.5}
        sx={{ alignSelf: "start", borderTop: 1, borderColor: "primary.main", pt: 3 }}>
        <Typography variant="h2" sx={{ fontSize: "1.8rem" }}>What to send for a quote</Typography>
        <Box component="ul" sx={{ pl: 2.5, color: "text.secondary", "& li + li": { mt: 1.5 } }}>
          {service.brief.map(item => <li key={item}>{item}</li>)}
        </Box>
        <Button component={RouterLink} to="/contact/" variant="contained">Request a quote</Button>
        <Link component={RouterLink} to="/services/#questions">Fees, timing and other questions</Link>
        <Typography variant="h2" sx={{ fontSize: "1.8rem", pt: 1 }}>Further reading</Typography>
        {guidesFor(service).map(guide => <Link key={guide.path} component={RouterLink} to={guide.path}>{guide.title}</Link>)}
        {service.path === "/services/thesis-and-dissertation-proofreading/" &&
          <Link component={RouterLink} to={checklistPath}>Thesis submission checklist</Link>}
      </Stack>
    </Box>
    <Stack component="nav" aria-label="Other proofreading services" spacing={2}
      sx={{ mt: 6, pt: 3, borderTop: 1, borderColor: "divider" }}>
      <Typography variant="h3" component="h2">Other proofreading services</Typography>
      <Stack direction="row" flexWrap="wrap" gap={2.5}>
        {services.filter(item => item.path !== service.path).map(item =>
          <Link key={item.path} component={RouterLink} to={item.path}>{item.name}</Link>)}
      </Stack>
    </Stack>
  </Container>
);
