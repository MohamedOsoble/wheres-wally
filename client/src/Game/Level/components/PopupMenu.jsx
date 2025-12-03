import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

export default function PopupMenu({
  level,
  anchorEl,
  open,
  handleClose,
  mousePosition,
  handleSelect,
}) {
  const validTargets = level.targets.filter(
    (person) => person.isFound === false
  );
  const listItems = validTargets.map((person) => (
    <MenuItem id={person.name} onClick={handleSelect}>
      {person.name}
    </MenuItem>
  ));
  return (
    <Menu
      id="basic-menu"
      anchorEl={anchorEl}
      open={open}
      onClose={handleClose}
      anchorOrigin={{
        vertical: mousePosition.y,
        horizontal: mousePosition.x,
      }}
      slotProps={{
        list: {
          "aria-labelledby": "game-image",
        },
      }}
    >
      {listItems}
    </Menu>
  );
}
