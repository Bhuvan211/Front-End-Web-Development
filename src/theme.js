import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            background: {
              default: '#181a1b',
              paper: '#23272b',
            },
            text: {
              primary: '#f5f5f5',
              secondary: '#bdbdbd',
            },
          }
        : {
            background: {
              default: '#f5f5f5',
              paper: '#fff',
            },
            text: {
              primary: '#222',
              secondary: '#555',
            },
          }),
    },
  });
