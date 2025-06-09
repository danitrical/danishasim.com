import { Box, Typography, Stack, Divider, IconButton, Tooltip } from "@mui/material";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaSnapchatGhost,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";
import { FaBehance } from "react-icons/fa6";
import React from "react";

export const Footer = () => {
  const iconStyle = {
    color: "#ccc",
    fontSize: "1.5rem",
    transition: "color 0.3s ease",
    "&:hover": { color: "#217ced" },
  };

  const socialLinks: { title: string; href: string; icon: React.ElementType }[] = [
    { title: "GitHub", href: "https://github.com/danitrical", icon: FaGithub as React.ElementType },
    { title: "LinkedIn", href: "https://linkedin.com/in/danitrical", icon: FaLinkedin as React.ElementType },
    { title: "Email", href: "mailto:hey@danishasim.com", icon: FaEnvelope as React.ElementType },
    { title: "Instagram", href: "https://instagram.com/danitrical", icon: FaInstagram as React.ElementType },
    { title: "Snapchat", href: "https://snapchat.com/add/danitrical", icon: FaSnapchatGhost as React.ElementType },
    { title: "YouTube", href: "https://youtube.com/@danitrical", icon: FaYoutube as React.ElementType },
    { title: "Behance", href: "https://behance.net/danitrical", icon: FaBehance as React.ElementType },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: `linear-gradient(to top right, #1e1e1e, #2d2d2d)`,
        color: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        px: { xs: 4, md: 8 },
        py: { xs: 4, md: 4 },
        marginX: "25px",
        marginY: "20px",
        textAlign: "center",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: { xs: "1.2rem", md: "1.5rem" } }}>
        Muhammad Danish Asim
      </Typography>

      <Typography variant="body2" sx={{ color: "#bbb", mb: 4 }}>
        Engineer by Degree, Developer by Passion.
      </Typography>

      <Divider sx={{ backgroundColor: "rgba(255,255,255,0.2)", mb: 3 }} />

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4, flexWrap: "wrap" }}>
        {socialLinks.map(({ title, href, icon: Icon }) => (
          <Tooltip key={title} title={title}>
            <IconButton
              href={href}
              target="_blank"
              rel="noopener"
              sx={iconStyle}
            >
              <Icon style={{ fontSize: "1.5rem" }} />
            </IconButton>
          </Tooltip>
        ))}
      </Stack>

      <Typography variant="subtitle2" sx={{ color: "#777" }}>
        © {new Date().getFullYear()} Muhammad Danish Asim. All rights reserved.
      </Typography>
    </Box>
  );
};
