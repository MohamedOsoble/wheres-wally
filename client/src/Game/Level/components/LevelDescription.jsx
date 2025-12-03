import Button from "@mui/material/Button";

export default function LevelDescription({ level, startGame }) {
  const targets = level.targets;
  const API = "http://localhost:3000";
  return (
    <div id="level-description">
      <h2>{level.name}</h2>
      <h3>Characters to find: </h3>
      <ol>
        {targets.map((target, index) => (
          <li key={index} style={{ display: "flex", justifyContent: "center" }}>
            <h3 style={{ alignContent: "center" }}>{target.name}: </h3>
            <img src={API + target.image} />
          </li>
        ))}
      </ol>
      <Button color="inherit" onClick={startGame}>
        Start
      </Button>
    </div>
  );
}
