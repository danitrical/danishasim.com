import React from "react";
import { Box, Typography, Button, Avatar } from "@mui/material";
import ProfileImage from "../../assets/IMG_1858.jpg";
export const ProfileCard = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#1e1e1e",
        padding: "50px",
        borderRadius: "16px",
      }}
    >
      <Box sx={{width: '50%', alignItems: 'center'}}>
        <Avatar
              src={ProfileImage} // Replace with your image URL
              alt="Profile Picture"
              sx={{
                width: 500,
                height: 500,
                border: "20px solid #333",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.5)",
              }}
            />
      </Box>
      <Box sx={{ marginLeft: "50px", width: '50%' }}>
      <Typography variant="subtitle1" color="gray" gutterBottom>
      Engineer by Degree, Developer by Passion, Innovator by Heart.

          </Typography>
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", color: "#fff" }}
            gutterBottom
          >
            Muhammad Danish Asim
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#aaa", lineHeight: 1.8, marginBottom: "16px" }}
          >
                  A dedicated software engineer with a passion for creating efficient, scalable, and innovative solutions. With expertise in modern frameworks, cloud technologies, and AI integration, I specialize in developing user-focused applications and optimizing systems for performance. Whether building robust architectures, crafting intuitive interfaces, or solving complex technical challenges, I’m committed to advancing technology through thoughtful engineering. Explore my portfolio to learn more about my work and journey."
          </Typography>

          {/* Action Buttons */}
          <Box display="flex" gap={2}>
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
