import { Box, Link, Stack, Typography } from "@mui/material";
import ciepLogo from "../assets/ciep-entry-level.png";

export const CiepMembershipPanel = (): JSX.Element => (
  <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }}
    gap={2} sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
    <Typography color="text.secondary">
      I’m an Entry-Level Member of the <Link href="https://www.ciep.uk/">Chartered Institute of Editing and Proofreading</Link> (CIEP).
    </Typography>
    {/* The square badge has transparent space above and below the artwork. */}
    <Box sx={{ width: 192, height: 104, overflow: "hidden", flexShrink: 0, bgcolor: "#fff" }}>
      <Box component="img" src={ciepLogo} alt="" width={192} height={192} sx={{ display: "block", mt: "-44px" }} />
    </Box>
  </Stack>
);
