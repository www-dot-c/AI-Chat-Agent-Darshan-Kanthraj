import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary:   { main: '#e03131', dark: '#c92a2a', light: '#ff6b6b', contrastText: '#fff' },
    secondary: { main: '#3b5bdb', contrastText: '#fff' },
    success:   { main: '#2f9e44' },
    background:{ default: '#eef0f4', paper: '#fff' },
    text:      { primary: '#1a1a2e', secondary: '#666' },
  },
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root:       { width: 40, height: 22, padding: 0 },
        switchBase: {
          padding: 2,
          '&.Mui-checked':            { transform: 'translateX(18px)' },
          '&.Mui-checked + .MuiSwitch-track': { opacity: 1 },
        },
        thumb: { width: 18, height: 18, boxShadow: '0 1px 4px rgba(0,0,0,0.2)' },
        track: { borderRadius: 11, opacity: 1, backgroundColor: '#ddd' },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { fontSize: 13, borderRadius: 6, margin: '2px 6px' },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { fontSize: 11, borderRadius: 6 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            fontSize: 13,
            '& fieldset': { borderColor: '#eee' },
            '&:hover fieldset': { borderColor: '#ddd' },
          },
        },
      },
    },
  },
});

export default theme;
