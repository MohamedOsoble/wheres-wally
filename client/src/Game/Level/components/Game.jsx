export default function Game({ level, open, handleClick, handleMouseMove }) {
  // Might wanna pass this around
  const API = "http://localhost:3000";
  return (
    <div id="game">
      <img
        src={API + level.uri}
        onMouseMove={handleMouseMove}
        style={{ minWidth: "750px", maxWidth: "95vw" }}
        id="game-image"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      />
    </div>
  );
}
