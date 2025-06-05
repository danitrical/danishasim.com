import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ProfileImage from "../../assets/_DSC5372.jpg";

export const ProfileCard = () => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 700, md: 900 },
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        backgroundImage: `
      linear-gradient(to right, rgba(30,30,30,0.95) 40%, rgba(30,30,30,0.4) 70%, rgba(0,0,0,0)),
      url(${ProfileImage})
    `,
        backgroundSize: "cover",
        backgroundPosition: '50% 10%',
        borderRadius: "16px",
        overflow: "hidden",
        p: { xs: 2, md: 8 },
        marginX: '25px'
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
          position: "relative",
          zIndex: 2,
          maxWidth: 700,
          width: "100%",
          textAlign: "left",
        }}
      >
        <Typography variant="h6" color="gray" gutterBottom>
          Engineer by Degree, Developer by Passion, Innovator by Heart.
        </Typography>
        <Typography
          variant="h3"
          sx={{ fontWeight: "bold", color: "#fff" }}
          gutterBottom
        >
          Muhammad Danish
        </Typography>
        {/* <Typography
          variant="body1"
          sx={{
            color: "#aaa",
            lineHeight: 1.8,
            marginBottom: "16px",
          }}
        >
          A dedicated software engineer with a passion for creating efficient,
          scalable, and innovative solutions. With expertise in modern
          frameworks, cloud technologies, and AI integration, I specialize in
          developing user-focused applications and optimizing systems for
          performance. Whether building robust architectures, crafting
          intuitive interfaces, or solving complex technical challenges, I’m
          committed to advancing technology through thoughtful engineering.
          Explore my portfolio to learn more about my work and journey.
        </Typography> */}
        <Box
          display="flex"
          justifyContent="flex-start"
          gap={2}
          flexWrap="wrap"
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#1976d2",
              color: "#fff",
              textTransform: "none",
              borderRadius: "24px",
              padding: "8px 24px",
              "&:hover": { backgroundColor: "#125ca1" },
            }}
          >
            Download CV
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              textTransform: "none",
              borderRadius: "24px",
              padding: "8px 24px",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderColor: "#aaa",
              },
            }}
          >
            Contact
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
