import React from 'react';
import { Box } from '@mui/material';
import { Header } from '../../header';
import { ProfileCard } from '../../main';

export const LandingPage = () => {
  return (
    <Box>
      <Header />
      <ProfileCard />
    </Box>
  );
}