import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        primary: {
            light: '#C27446',
            main: '#9A5026',
            dark: '#7D3F1C',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#2F5D46',
            contrastText: '#FFFFFF',
        },
        success: {
            main: '#2F5D46',
            light: '#ECF4EF',
            dark: '#224534',
        },
        error: {
            main: '#B43E2B',
            light: '#FDF0EE',
            dark: '#8F3021',
        },
        warning: {
            main: '#B87D28',
            light: '#FCF5E8',
            dark: '#93621D',
        },
        background: {
            default: '#F8F6F2',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1E1915',
            secondary: '#6B6056',
        },
        divider: '#E6E0D6',
    },
    typography: {
        fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        h1: { fontFamily: '"Fraunces", Georgia, serif' },
        h2: { fontFamily: '"Fraunces", Georgia, serif' },
        h3: { fontFamily: '"Fraunces", Georgia, serif' },
    },
    shape: {
        borderRadius: 10,
    },
    components: {
        MuiAlert: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    border: '1px solid transparent',
                },
                standardSuccess: {
                    backgroundColor: '#ECF4EF',
                    color: '#224534',
                    borderColor: '#C5DEC9',
                    '& .MuiAlert-icon': { color: '#2F5D46' },
                },
                standardError: {
                    backgroundColor: '#FDF0EE',
                    color: '#8F3021',
                    borderColor: '#EFC6BF',
                    '& .MuiAlert-icon': { color: '#B43E2B' },
                },
                standardWarning: {
                    backgroundColor: '#FCF5E8',
                    color: '#7A5116',
                    borderColor: '#EBD5AE',
                    '& .MuiAlert-icon': { color: '#B87D28' },
                },
            },
        },
    },
});
