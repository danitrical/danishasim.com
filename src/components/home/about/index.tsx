import { Box } from "@mui/material"

export const About = () => {
  return <Box
  sx={{
        position: "relative",
        minHeight: { xs: 700, md: 900 },
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        
        backgroundSize: "cover",
        backgroundPosition: '50% 10%',
        borderRadius: "16px",
        overflow: "hidden",
        p: { xs: 2, md: 8 },
        marginX: '25px'
      }}>

  </Box>
}