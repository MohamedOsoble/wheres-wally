import ListItem from "@mui/material/ListItem";
import data from "../data/data";
const highscores = data.highscores;

function getTime(time) {
  // Minutes calculation
  const minutes = Math.floor((time % 360000) / 6000);

  // Seconds calculation
  const seconds = Math.floor((time % 6000) / 100);

  // Milliseconds calculation
  const milliseconds = time % 100;

  return {
    minutes: minutes,
    seconds: seconds,
    milliseconds: milliseconds,
  };
}

function isHighScore(mapName, time) {
  const map = highscores.find((item) => item.name === mapName);
  if (map.length < 10) {
    return true;
  } else if (map[9]["time"] > time) {
    return true;
  }
  return false;
}

export { getTime, isHighScore };
