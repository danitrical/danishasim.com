import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { motion } from "framer-motion";
import {
  FaCode,
  FaPaintbrush,
  FaServer,
  FaPenRuler,
} from "react-icons/fa6";

type Skill = {
  title: string;
  icon: React.ElementType;
  description: string;
};

const skills: Skill[] = [
  {
    title: "Software Development",
    icon: FaCode as React.ElementType,
    description:
      "Building scalable and maintainable apps using JavaScript, TypeScript, React, NestJS, and modern API practices.",
  },
  {
    title: "Graphic Design",
    icon: FaPaintbrush as React.ElementType,
    description:
      "Crafting clean, branded visuals using Photoshop, Illustrator, and Canva. Design that communicates purpose.",
  },
  {
    title: "DevOps & Infrastructure",
    icon: FaServer as React.ElementType,
    description:
      "Automating deployments and infrastructure with Docker, AWS, Terraform, and GitHub Actions. CI/CD at heart.",
  },
  {
    title: "UI/UX Design",
    icon: FaPenRuler as React.ElementType,
    description:
      "Creating user-first interfaces with Figma & Adobe XD. Focused on clean visuals, usability, and responsiveness.",
  },
];

export const SkillsSection = () => {
  return (
    <Box
      component="section"
      sx={{
        textAlign: "center",
        py: 10,
        px: { xs: 3, md: 8 },
        color: "#1e1e1e",
        marginX: '25px',
        background: `linear-gradient(to top right, #1e1e1e, #2d2d2d)`,
        borderRadius: "16px",

      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 2,
          textTransform: "uppercase",
          color: "#217ced",
        }}
      >
        What I Can Do
      </Typography>
      <Box
        sx={{
          width: 60,
          height: 4,
          backgroundColor: "#217ced",
          mx: "auto",
          mb: 6,
          borderRadius: 2,
        }}
      />

      <Grid container spacing={4}>
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "32px 20px",
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
                  height: "100%",
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    backgroundColor: "#f0f0f0",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "0 auto 20px",
                    color: "#217ced",
                  }}
                >
                  <Icon size="1.8rem" />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  {skill.title}
                </Typography>
                <Typography variant="body1" sx={{ color: "#555", px: 1 }}>
                  {skill.description}
                </Typography>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};
