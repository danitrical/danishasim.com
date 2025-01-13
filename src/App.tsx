import React from 'react';
import './App.css';
import { Header } from './components';
import { Box } from '@mui/material';
import { ProfileCard } from './components/main';

function App() {
  return (
    <Box className='m-12 bg-[#222222] rounded-lg'>
      <Header />
      <ProfileCard />
    </Box>
    );
}

export default App;
