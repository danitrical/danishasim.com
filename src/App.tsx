import React from 'react';
import './App.css';
import { LandingPage } from './components/home/landing-page';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LandingPage />
    </ThemeProvider>
    );
}

export default App;
