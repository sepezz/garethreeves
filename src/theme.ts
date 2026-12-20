import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";

export const EDITORIAL_FONT = '"Newsreader Variable", Georgia, "Times New Roman", serif';

export const getTheme = (mode: PaletteMode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "light" ? "#596660" : "#93a39a",
      },
      secondary: {
        main: mode === "light" ? "#8a8376" : "#a79f93",
      },
      background: {
        default: mode === "light" ? "#f7f5f1" : "#151917",
        paper: mode === "light" ? "#fffdf9" : "#1d2320",
      },
      text: {
        primary: mode === "light" ? "#1f2522" : "#f3f5f2",
        secondary: mode === "light" ? "#5d675f" : "#b8c0bb",
      },
      divider: mode === "light" ? "#ddd8cf" : "#343c38",
    },
    typography: {
      fontFamily: '"Helvetica Neue", "Arial", sans-serif',
      h1: {
        fontFamily: EDITORIAL_FONT,
        fontSize: "clamp(2.65rem, 5.3vw, 4.5rem)",
        lineHeight: 1.08,
        letterSpacing: "-0.03em",
        fontWeight: 400,
      },
      h2: {
        fontFamily: EDITORIAL_FONT,
        fontSize: "clamp(2rem, 3.4vw, 2.8rem)",
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        fontWeight: 400,
      },
      h3: {
        fontFamily: EDITORIAL_FONT,
        fontSize: "1.5rem",
        lineHeight: 1.25,
        fontWeight: 500,
      },
      body1: {
        fontSize: "1rem",
        lineHeight: 1.75,
      },
      body2: {
        fontSize: "1rem",
        lineHeight: 1.7,
      },
      caption: {
        fontSize: "0.875rem",
        lineHeight: 1.6,
      },
      overline: {
        fontSize: "0.75rem",
        letterSpacing: "0.12em",
      },
      button: {
        textTransform: "none",
        fontWeight: 500,
        letterSpacing: "0.01em",
      },
    },
    shape: {
      borderRadius: 4,
    },
    components: {
      MuiContainer: {
        styleOverrides: {
          root: {
            maxWidth: "1100px",
            paddingLeft: 20,
            paddingRight: 20,
            "@media (min-width:600px)": {
              paddingLeft: 24,
              paddingRight: 24,
            },
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 4,
            paddingInline: 20,
            minHeight: 44,
            whiteSpace: "normal",
          },
          outlined: {
            borderColor: mode === "light" ? "#cfc8bc" : "#4a5550",
            backgroundColor:
              mode === "light"
                ? "rgba(255, 253, 249, 0.45)"
                : "rgba(243, 245, 242, 0.02)",
            color: mode === "light" ? undefined : "#d7ddd9",
          },
          contained: {
            backgroundColor: mode === "light" ? "#5c6862" : "#8ea096",
            color: mode === "light" ? undefined : "#151917",
            ...(mode === "dark" && { "&:hover": { backgroundColor: "#93a39a" } }),
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor:
              mode === "light" ? undefined : "rgba(243, 245, 242, 0.03)",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          InputLabelProps: { shrink: true },
          variant: "outlined",
          fullWidth: true,
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            backgroundColor:
              mode === "light"
                ? "rgba(255, 253, 249, 0.72)"
                : "rgba(243, 245, 242, 0.03)",
          },
          notchedOutline: {
            borderColor: mode === "light" ? "#858a80" : "#829188",
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: mode === "light" ? "#667167" : "#b0b8b2",
          },
        },
      },
    },
  });
