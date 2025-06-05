import { Box } from "@mui/material";
export const BoxComponent = ({child}: {child: React.ReactNode}) => {
  return (
    <Box
          sx={{
            position: "relative",
            minHeight: { xs: 700, md: 900 },
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            backgroundSize: "cover",
            borderRadius: "16px",
            overflow: "hidden",
            p: { xs: 2, md: 8 },
            marginX: '25px'
          }}
        >
{child}
        </Box>
  )
}