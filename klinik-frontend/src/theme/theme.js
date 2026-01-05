import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#0097a7", // Cyan 700 - Matches new Gradient Logo
            light: "#56c8d8",
            dark: "#006064",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#1976d2", // Blue - Trust
            light: "#63a4ff",
            dark: "#004ba0",
            contrastText: "#ffffff",
        },
        background: {
            default: "#f4f6f8", // Soft Gray for app background
            paper: "#ffffff",
        },
        text: {
            primary: "#212121",
            secondary: "#757575",
        },
        success: {
            main: "#2e7d32",
        },
        error: {
            main: "#d32f2f",
        },
        warning: {
            main: "#ed6c02",
        },
        info: {
            main: "#0288d1",
        },
    },
    typography: {
        fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
        h1: {
            fontWeight: 700,
            fontSize: "2.5rem",
        },
        h2: {
            fontWeight: 600,
            fontSize: "2rem",
        },
        h3: {
            fontWeight: 600,
            fontSize: "1.75rem",
        },
        h4: {
            fontWeight: 600,
            fontSize: "1.5rem",
        },
        h5: {
            fontWeight: 500,
            fontSize: "1.25rem",
        },
        h6: {
            fontWeight: 500,
            fontSize: "1rem",
        },
        button: {
            fontWeight: 600,
            textTransform: "none", // Modern feel, no all-caps
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8, // Modern rounded corners
                    padding: "8px 22px",
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "0px 2px 4px -1px rgba(0,0,0,0.2)",
                    },
                },
                containedPrimary: {
                    "&:hover": {
                        backgroundColor: "#00695c",
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)", // Soft shadow
                    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                    "&:hover": {
                        // box_shadow handled by specific hover cards, but basic card stays clean
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                rounded: {
                    borderRadius: 12,
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 8,
                    },
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                head: {
                    fontWeight: 600,
                    backgroundColor: "#f9fafb",
                    color: "#424242",
                },
            },
        },
    },
});

export default theme;
