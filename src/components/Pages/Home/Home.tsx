import { Box, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const HeroContainer = styled(Box)(() => ({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  padding: "0 2%",
  backgroundColor: "#0f172a",
  color: "#fff",
}));

const Highlight = styled("span")({
  color: "#00eaff",
});

const Home = () => {
  return (
    <HeroContainer>
      <Stack spacing={3}>
        <Typography variant="h3" fontWeight={700}>
          Hi, I’m <Highlight>Bholasankar Nanda</Highlight> 👋
        </Typography>

        <Typography variant="h5" sx={{ opacity: 0.8 }}>
          Frontend Developer
        </Typography>

        <Typography
          variant="body1"
          sx={{
            maxWidth: 500,
            opacity: 0.7,
            textAlign: "justify",
            fontSize: "18px",
          }}
        >
          I don't just write code—I masterfully craft compelling user
          experiences. I engineer cutting-edge, high-performance web
          applications that are inherently user-friendly and effortlessly
          scalable, all while adhering to pristine architecture and delivering a
          beautiful, accessible UI.
        </Typography>
      </Stack>

      {/* Right Side Illustration / Photo */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
        }}
      >
        <img
          src="/imges/heroimage.png"
          alt="developer illustration"
          style={{
            width: 550,
            height: 550,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </Box>
    </HeroContainer>
  );
};

export default Home;
