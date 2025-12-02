import { Box, Typography, Stack } from "@mui/material";
// Assuming the path is correct for your data and UI component
import { projects } from "../../../data/projects";
import ProjectCard from "../../UI/Projectcard/ProjectCard";

const Project = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "#fff",
        padding: { xs: "20% 5%", md: "6% 2%" },
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{
          mb: 5,
          color: "#00eaff",
          fontSize: { xs: "2rem", md: "2.5rem" },
        }}
        textAlign={"center"}
      >
        Projects
      </Typography>

      {/* Container for Project Cards */}
      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="center"
        alignItems={"stretch"}
        gap={{ xs: "30px", md: "30px" }}
        maxWidth="1300px"
        margin="0 auto"
      >
        {projects.map((proj) => (
          <ProjectCard key={proj.name} project={proj} />
        ))}
      </Stack>
    </Box>
  );
};

export default Project;
