import React, { FC, useState } from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export const Header: FC<any> = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const links = [
    { title: 'Home', url: '/' },
    { title: 'Resume', url: '/resume' },
    { title: 'Portfolio', url: '/portfolio' },
    { title: 'Contact', url: '/contact' }
  ];

  const renderLinks = (onClick?: () => void) =>
    links.map((link, index) => (
      <Grid key={index} item xs={12} sx={{ mb: isMobile ? 2 : 0 }}>
        <Typography
          variant="h6"
          component="a"
          href={link.url}
          sx={{
            color: '#fff',
            textDecoration: 'none',
            display: 'block',
            width: '100%',
            ...(isMobile && { fontSize: 20 })
          }}
          onClick={onClick}
        >
          {link.title}
        </Typography>
      </Grid>
    ));

  return (
    <Grid
      container
      alignItems="center"
      justifyContent="space-between"
      height={86}
      className="px-12"
    >
      <Grid item xs={8}>
        <Typography
          className="font-gilroy"
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, color: '#fff' }}
        >
          Muhammad Danish
        </Typography>
      </Grid>
      <Grid item xs={4} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        {isMobile ? (
          <>
            <IconButton
              edge="end"
              color="inherit"
              aria-label="menu"
              onClick={() => setDrawerOpen(true)}
              sx={{ color: '#fff' }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="right"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              PaperProps={{ sx: { background: '#222', width: 220 } }}
            >
              <Box sx={{ p: 3 }}>
                {renderLinks(() => setDrawerOpen(false))}
              </Box>
            </Drawer>
          </>
        ) : (
          <Grid container spacing={4} justifyContent="flex-end">
            {links.map((link, index) => (
              <Grid key={index} item>
                <Typography
                  variant="h6"
                  component="a"
                  href={link.url}
                  sx={{ color: '#fff', textDecoration: 'none' }}
                >
                  {link.title}
                </Typography>
              </Grid>
            ))}
          </Grid>
        )}
      </Grid>
    </Grid>
  );
};
