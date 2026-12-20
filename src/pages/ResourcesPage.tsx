import { Box, Breadcrumbs, Button, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { checklistPath, checklistPdf, guides, resourcePath, serviceFor, type Guide } from "../constants/resources";
import checklist from "../constants/checklist.json";
import { EDITORIAL_FONT } from "../theme";

const spacing = { py: { xs: 4, md: 7 }, overflowWrap: "anywhere" };
const rule = { borderTop: 1, borderColor: "divider", pt: 3 };
const titleLink = {
  textDecorationThickness: "1px", textDecorationColor: "text.secondary",
  textUnderlineOffset: "0.15em", "&:hover": { textDecorationThickness: "2px" },
};
const download = <Button href={checklistPdf} download variant="contained">Download checklist (PDF)</Button>;

export const ResourcesPage = () => (
  <Container maxWidth="lg" sx={spacing}>
    <Stack direction={{ xs: "column", md: "row" }} gap={4} justifyContent="space-between" mb={6}>
      <Stack spacing={2} maxWidth={650}>
        <Typography variant="overline" color="text.secondary">Resources</Typography>
        <Typography variant="h1">Proofreading guides</Typography>
        <Typography color="text.secondary">A few notes on the business of finishing a piece of writing, from deciding when to let somebody else read it to making sense of the file you get back.</Typography>
      </Stack>
      <Stack alignItems="flex-start" spacing={1.5} sx={{ borderLeft: 2, borderColor: "primary.main", pl: 3, justifyContent: "center" }}>
        <Typography variant="overline" color="text.secondary">The final read · One page</Typography>
        <Typography variant="h2" sx={{ fontSize: "2rem" }}>
          <Link component={RouterLink} to={checklistPath} color="inherit" sx={titleLink}>Thesis submission checklist</Link>
        </Typography>
        {download}
      </Stack>
    </Stack>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 4, md: 6 } }}>
      {guides.map(guide => (
        <Stack key={guide.path} spacing={1.5} sx={rule}>
          <Typography variant="h2" sx={{ fontSize: "2rem", textWrap: "balance" }}>
            <Link component={RouterLink} to={guide.path} color="inherit" sx={titleLink}>{guide.title}</Link>
          </Typography>
          <Typography color="text.secondary">{guide.description}</Typography>
        </Stack>
      ))}
    </Box>
  </Container>
);

const Heading = ({ title }: { title: string }) => (
  <>
    <Breadcrumbs aria-label="Breadcrumb">
      <Link component={RouterLink} to="/">Home</Link>
      <Link component={RouterLink} to={resourcePath}>Resources</Link>
      <Box component="span" aria-current="page">{title}</Box>
    </Breadcrumbs>
    <Typography variant="h1" sx={{ fontSize: "clamp(2.25rem, 5vw, 4rem)", textWrap: "balance" }}>{title}</Typography>
  </>
);

export const GuidePage = ({ guide }: { guide: Guide }) => {
  const service = serviceFor(guide);
  return (
    <Container maxWidth={false} sx={{ ...spacing, maxWidth: 780 }}>
      <Stack component="article" spacing={4}>
        <Heading title={guide.title} />
        <Typography color="text.secondary">By Gareth Reeves</Typography>
        <Typography sx={{ fontFamily: EDITORIAL_FONT, fontSize: "1.55rem", lineHeight: 1.45 }}>{guide.lead}</Typography>
        {guide.sections.map(section => (
          <Stack key={section.heading} spacing={2}>
            <Typography variant="h2" sx={{ fontSize: "2rem" }}>{section.heading}</Typography>
            {section.paragraphs.map(text => <Typography key={text} sx={{ fontSize: "1.0625rem" }}>{text}</Typography>)}
          </Stack>
        ))}
        {guide.reference && <Typography>Further reading · <Link href={guide.reference.url}>{guide.reference.name}</Link></Typography>}
        <Box component="aside" aria-label="About the author" sx={{ borderLeft: 2, borderColor: "primary.main", pl: 2.5 }}>
          <Typography color="text.secondary">
            <Link component={RouterLink} to="/about/">Gareth Reeves</Link> is a Cambridge-based proofreader with a PhD in English literature from Durham University. He works with authors and researchers across the UK.
          </Typography>
        </Box>
        <Stack component="nav" aria-label="Related pages" alignItems="flex-start" spacing={1.5} sx={rule}>
          <Typography variant="h2" sx={{ fontSize: "2rem" }}>Related guides</Typography>
          {guides.filter(item => guide.related.includes(item.path)).map(item => (
            <Link key={item.path} component={RouterLink} to={item.path}>{item.title}</Link>
          ))}
          {guide.service === "/services/thesis-and-dissertation-proofreading/" &&
            <Link component={RouterLink} to={checklistPath}>Thesis submission checklist</Link>}
          <Link component={RouterLink} to={resourcePath}>All proofreading guides</Link>
          <Typography sx={{ pt: 1 }}>My services · <Link component={RouterLink} to={service.path}>{service.name}</Link></Typography>
        </Stack>
      </Stack>
    </Container>
  );
};

export const ChecklistPage = () => (
  <Container maxWidth="md" sx={spacing}>
    <Stack spacing={4}>
      <Heading title="Thesis submission checklist" />
      <Typography>Use this alongside your department’s instructions. You can tick the boxes here while the page is open, or download the one-page PDF to save your progress or print a copy.</Typography>
      <Box>{download}</Box>
      {(checklist as [string, string[]][]).map(([heading, items]) => (
        <Stack key={heading} spacing={1.5} sx={rule}>
          <Typography variant="h2" sx={{ fontSize: "2rem" }}>{heading}</Typography>
          {items.map(item => (
            <Box component="label" key={item} sx={{ display: "flex", gap: 2, cursor: "pointer", lineHeight: 1.6 }}>
              <Box component="input" type="checkbox" sx={{ width: 18, height: 18, flexShrink: 0, mt: "4px", accentColor: "primary.main" }} />
              {item}
            </Box>
          ))}
        </Stack>
      ))}
      <Link component={RouterLink} to="/services/thesis-and-dissertation-proofreading/">Thesis and dissertation proofreading</Link>
    </Stack>
  </Container>
);
