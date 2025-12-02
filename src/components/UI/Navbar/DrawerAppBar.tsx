import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link, useLocation } from "react-router-dom";

interface Props {
  window?: () => Window;
}

const drawerWidth = 240;
const NEON_BLUE = "#00eaff";
const DARK_BG = "#0f172a";
const MEDIUM_BG = "#172033";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Project", path: "/project" },
  { name: "Contact", path: "/contact" },
];

export default function DrawerAppBar(props: Props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "center",
        bgcolor: MEDIUM_BG,
        height: "100%",
      }}
    >
      <Typography
        variant="h6"
        sx={{ my: 2, color: NEON_BLUE, fontWeight: 700 }}
      >
        Bholasankar
      </Typography>
      <Divider sx={{ bgcolor: NEON_BLUE }} />
      <List>
        {/* Mobile Navigation Links */}
        {navLinks.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.name} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  textAlign: "center",
                  color: isActive ? NEON_BLUE : "#fff",
                  bgcolor: isActive ? `${NEON_BLUE}1A` : "transparent",
                  "&:hover": {
                    bgcolor: `${NEON_BLUE}0F`,
                    color: NEON_BLUE,
                  },
                }}
              >
                <ListItemText primary={item.name} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  const container =
    window !== undefined ? () => window().document.body : undefined;

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar component="nav" sx={{ bgcolor: DARK_BG }}>
        <Toolbar>
          {/* Mobile Menu Icon */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" }, color: NEON_BLUE }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo/Brand (Mobile View) */}
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              fontSize: 24,
              display: { xs: "block", sm: "none" },
              color: NEON_BLUE,
            }}
          >
            Bholasankar
          </Typography>

          {/* Logo/Brand (Desktop View) */}
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              fontSize: 28,
              display: { xs: "none", sm: "block" },
              color: NEON_BLUE,
            }}
          >
            Bholasankar
          </Typography>

          {/* Desktop Navigation Links */}
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.path}
                  sx={{
                    color: isActive ? NEON_BLUE : "#fff",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 16,
                    mx: 1,
                    py: 1.5,
                    borderBottom: isActive
                      ? `2px solid ${NEON_BLUE}`
                      : "2px solid transparent",
                    "&:hover": {
                      color: NEON_BLUE,
                      backgroundColor: "transparent",
                      borderBottom: `2px solid ${NEON_BLUE}`,
                    },
                  }}
                >
                  {item.name}
                </Button>
              );
            })}
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              bgcolor: MEDIUM_BG,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
      <Toolbar />
    </Box>
  );
}
