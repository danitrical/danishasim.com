import React from "react";
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import ProfileImage from "../../assets/_DSC5372.jpg";

export const ProfileCard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const backgroundGradient = isMobile
    ? `linear-gradient(to top, rgba(30,30,30,0.95) 30%, rgba(30,30,30,0.4) 60%, rgba(0,0,0,0))`
    : `linear-gradient(to right, rgba(30,30,30,0.95) 40%, rgba(30,30,30,0.4) 70%, rgba(0,0,0,0))`;

  const fontSizeName = isMobile
    ? `2.5rem`
    : `5rem`;
  const fontSizeSubTitle = isMobile
    ? `1.5rem`
    : `2rem`;

  const fontSizeDetails = isMobile
    ? `1rem`
    : `1.25rem`;

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 700, md: 900 },
        display: "flex",
        alignItems: { xs: "flex-end", md: "center" },
        justifyContent: "flex-start",
        backgroundImage: `${backgroundGradient}, url(${ProfileImage})`,
        backgroundSize: "cover",
        backgroundPosition: '50% 10%',
        borderRadius: "16px",
        overflow: "hidden",
        p: { xs: 2, md: 8 },
        marginX: '25px',
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          zIndex: 2,
          maxWidth: 700,
          width: "100%",
          textAlign: "left",
          mb: { xs: 4, md: 0 },
        }}
      >
        <Typography
          variant="h4"
          color="gray"
          sx={{ fontWeight: "bold", fontSize: `${fontSizeSubTitle}` }}
        >
          Hello! My name is
        </Typography>

        <Typography
          variant="h1"
          sx={{
            fontWeight: "bold",
            color: "#fff",
            fontSize: `${fontSizeName}`,
          }}
        >
          Muhammad
          <br />
          Danish
        </Typography>

        <Typography
          variant="h6"
          color="gray"
          gutterBottom
          sx={{ fontSize: `${fontSizeDetails}` }}
        >
          Engineer by Degree, Developer by Passion, Innovator by Heart.
        </Typography>
      </Box>
    </Box>
  );
};
