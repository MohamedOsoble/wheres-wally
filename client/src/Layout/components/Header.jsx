import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import ColorModeSelect from "../../shared-theme/ColorModeSelect";

export default function Navbar() {
  return (
    <Box width="100%">
      <AppBar position="relative">
        <Toolbar>
          <Button color="inherit" href="/">
            Home
          </Button>
          <Button color="inherit" href="/game/select-level">
            Select Level
          </Button>
          <Button color="inherit" href="/high-scores">
            High Scores
          </Button>
          <ColorModeSelect />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
