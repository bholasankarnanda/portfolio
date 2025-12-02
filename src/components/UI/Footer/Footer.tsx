import { Box, Typography, Link, IconButton, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

const Footer = () => {
  // Change the year
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        bgcolor: "#172033",
        color: "#fff",
        padding: 3,
        textAlign: "center",
        borderTop: "3px solid #00eaff",
      }}
    >
      {/* Social Media Icons */}
      <Stack direction="row" spacing={2} justifyContent="center" mb={2}>
        <IconButton
          aria-label="Facebook"
          color="inherit"
          component={Link}
          href="https://www.facebook.com/"
          target="_blank"
          sx={{ color: "#00eaff", ":hover": { color: "#00cce0" } }}
        >
          <FacebookIcon fontSize="large" />
        </IconButton>

        <IconButton
          aria-label="Twitter"
          color="inherit"
          component={Link}
          href="https://x.com/"
          target="_blank"
          sx={{ color: "#00eaff", ":hover": { color: "#00cce0" } }}
        >
          <TwitterIcon fontSize="large" />
        </IconButton>

        <IconButton
          aria-label="LinkedIn"
          color="inherit"
          component={Link}
          href="https://www.linkedin.com/in/bholasankar-nanda-91b650250?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          sx={{ color: "#00eaff", ":hover": { color: "#00cce0" } }}
        >
          <LinkedInIcon fontSize="large" />
        </IconButton>

        <IconButton
          aria-label="GitHub"
          color="inherit"
          component={Link}
          href="https://github.com/bholasankarnanda"
          target="_blank"
          sx={{ color: "#00eaff", ":hover": { color: "#00cce0" } }}
        >
          <GitHubIcon fontSize="large" />
        </IconButton>
      </Stack>

      <Typography variant="body2" color="#ccc">
        &copy; {currentYear} My Portfolio. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
