import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import type { ProjectType } from "../../../data/projects.ts";

interface Props {
  project: ProjectType;
}

const ProjectCard = ({ project }: Props) => {
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 3,
        bgcolor: "#1e293b",
        color: "#fff",
        width: "100%",
        maxWidth: 380,
        boxShadow: "0px 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <Typography variant="h6" fontWeight={700} mb={2}>
        {project.name}
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
        {project.tech.map((item) => (
          <Chip
            key={item}
            label={item}
            sx={{
              bgcolor: "#00eaff",
              color: "#000",
              fontWeight: 600,
              mb: 1,
            }}
          />
        ))}
      </Stack>

      <Stack direction="row" spacing={2} mt={2}>
        <Button
          variant="contained"
          href={project.github}
          target="_blank"
          sx={{ bgcolor: "#00eaff", color: "#000", fontWeight: 600 }}
        >
          GitHub
        </Button>

        <Button
          variant="outlined"
          href={project.live}
          target="_blank"
          sx={{ color: "#00eaff", borderColor: "#00eaff", fontWeight: 600 }}
        >
          Live Demo
        </Button>
      </Stack>
    </Box>
  );
};

export default ProjectCard;
