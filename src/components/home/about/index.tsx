import React from "react";
import { Box, Typography, Divider } from "@mui/material";

export const AboutSection = () => {
  return (
    <Box
      sx={{
        background: `linear-gradient(to top right, #1e1e1e, #2d2d2d)`,
        color: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        p: { xs: 2, md: 8 },
        marginX: '25px',
        marginY: '20px'
        
      }}
      
    >
      <Box className="max-w-6xl mx-auto">
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "2rem", md: "2.5rem" },
            color: "#fff",
            mb: 2,
          }}
        >
          About Me
        </Typography>

        <Divider
          sx={{
            backgroundColor: "rgba(255,255,255,0.2)",
            height: "2px",
            width: "60px",
            mb: 6,
          }}
        />

        <Typography
          variant="body1"
          sx={{
            color: "#ccc",
            fontSize: { xs: "1rem", md: "1.15rem" },
            lineHeight: 1.8,
            maxWidth: "900px",
          }}
        >
          I’m Muhammad Danish Asim, a software engineer who thrives at the
          intersection of creativity and technology. My journey began with a
          passion for building impactful solutions—from crafting elegant UIs to
          architecting cloud-native systems.
          <br />
          <br />
          With hands-on experience in full-stack development, CI/CD automation,
          and cloud infrastructure, I aim to develop systems that are not only
          functional but forward-thinking. I’m passionate about innovation,
          thoughtful design, and solving real-world problems with scalable
          code.
          <br />
          <br />
          Whether it's writing clean APIs, optimizing performance, or mentoring
          peers, I bring a mindset of ownership and growth to every project.
        </Typography>
      </Box>
    </Box>
  );
};
