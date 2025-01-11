import React, { FC } from 'react';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';

export const Header: FC<any> = ({ toggleDrawer }) => {
  const links = [
    {
      title: 'Home',
      url: '/'
    },
    {
      title: 'Resume',
      url: '/resume'
    },
    {
      title: 'Portfolio',
      url: '/portfolio'
    },
    {
      title: 'Contact',
      url: '/contact'
    }
  ];

  const renderLinks = () => {
    return links.map((link, index) => (
      <Grid key={index} size={2} spacing={4}>
        <Typography variant="h6" component="a" href={link.url} sx={{ color: '#fff', textDecoration: 'none' }}>
          {link.title}
        </Typography>
      </Grid>
    ));
  };

  return (
      <Grid container alignItems="center" justifyContent="space-between" height={86} className="px-12">
        <Grid size={8}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#fff' }}>
            Muhammad Danish Asim
          </Typography>
        </Grid>
        <Grid container size={4}>
            {renderLinks()}
        </Grid>
      </Grid>
  );
};
