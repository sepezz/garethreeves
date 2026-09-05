import { Box, Link, Paper, Stack, Typography } from "@mui/material";
import ciepLogo from "../assets/ciep-logo.svg";
export const CiepMembershipPanel = (): JSX.Element => (
  <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
    <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} gap={3}>
      <Box component="img" src={ciepLogo} alt="Chartered Institute of Editing and Proofreading" loading="lazy" sx={{ width: 128, height: 80, objectFit: "contain", bgcolor: "#fffdf9", p: 1, borderRadius: 1 }} />
      <Box>
        <Typography variant="h3" component="h2" gutterBottom>My professional development</Typography>
        <Typography color="text.secondary">I’m a member of the <Link href="https://www.ciep.uk/">Chartered Institute of Editing and Proofreading</Link> (CIEP). My training includes its Proofreading Theses and Dissertations course.</Typography>
      </Box>
    </Stack>
  </Paper>
);
