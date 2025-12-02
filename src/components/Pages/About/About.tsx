import { Box, Button, Stack, Typography } from "@mui/material";

const About = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: { xs: "20% 5%", md: "0 2%" },
        backgroundColor: "#0f172a",
        color: "#fff",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={5}
        alignItems="center"
        justifyContent="center"
        width="100%"
        maxWidth={{ md: "1300px" }}
        margin="0 auto"
      >
        {/* Left Side Image */}
        <Box
          component="img"
          src="/imges/aboutimg.png"
          alt="Profile"
          sx={{
            width: { xs: 280, md: 550 },
            height: { xs: 280, md: 550 },
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #00eaff",
            boxShadow: "0px 4px 25px rgba(0, 234, 255, 0.3)",
          }}
        />

        {/* Right Side Info */}
        <Box
          sx={{
            maxWidth: { xs: "100%", md: "40%" },
            textAlign: { xs: "center", md: "left" },
            pt: { xs: 3, md: 0 },
          }}
        >
          <Typography
            variant="h3"
            fontWeight={700}
            mb={2}
            sx={{
              color: "#00eaff",
              fontSize: { xs: "2.5rem", md: "3rem" },
            }}
          >
            About Me
          </Typography>

          <Typography
            variant="body1"
            sx={{
              opacity: 0.8,
              lineHeight: 1.8,
              textAlign: { xs: "center", sm: "justify", md: "justify" },
              fontSize: "18px",
            }}
          >
            Hello! I’m <strong>Bholasankar Nanda</strong>, a passionate frontend
            developer specializing in React, TypeScript, and Material UI. I love
            creating clean, modern, and user-friendly web applications. My focus
            is on writing clean code and building beautiful interfaces.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              opacity: 0.8,
              lineHeight: 1.8,
              mt: 2,
              textAlign: { xs: "center", sm: "justify", md: "justify" },
              fontSize: "18px",
            }}
          >
            I enjoy learning new technologies, solving problems, and bringing
            ideas to life through code.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              mt: 4,
              bgcolor: "#00eaff",
              color: "#000",
              fontWeight: 700,
              ":hover": { bgcolor: "#00cce0" },
              display: "block",
              mx: { xs: "auto", md: 0 },
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: "170px", sm: "auto" },
            }}
            href="https://drive.google.com/file/d/1ZWqkO-odjuYqeAeKenv3pDtXhxXnNNkm/view?usp=drivesdk"
            target="_blank"
            download
          >
            Download CV
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default About;
