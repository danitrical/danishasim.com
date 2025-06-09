import React from 'react';
import { Box } from '@mui/material';
import { Header } from '../../header';
import { ProfileCard } from '../../main';
import { AboutSection } from '../about';
import { Footer } from '../../reusables/footer';
import { SkillsSection } from '../../skills';

export const LandingPage = () => {
  return (
    <Box>
      <Header />
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      <Footer />
    </Box>
  );
}