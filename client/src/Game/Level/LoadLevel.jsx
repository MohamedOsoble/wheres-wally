import { useState, useEffect } from "react";
import NewScore from "../../components/NewScore";
import PopupMenu from "./components/PopupMenu";
import Game from "./components/Game";
import LevelDescription from "./components/LevelDescription";
import { useParams } from "react-router";
import Button from "@mui/material/Button";
import axios from "axios";
import { getTime } from "../../utils/Utils";

const API = "http://localhost:3000";

function Timer({ isRunning, time, setTime }) {
  useEffect(() => {
    let intervalId;
    if (isRunning) {
      // setting time from 0 to 1 every 10 milisecond using javascript setInterval method
      intervalId = setInterval(() => setTime(time + 1), 10);
    }
    return () => clearInterval(intervalId);
  }, [isRunning, time]);

  const currTime = getTime(time);
  return (
    <div id="timer">
      <p id="time">
        Time: {currTime.minutes.toString().padStart(2, "0")}:
        {currTime.seconds.toString().padStart(2, "0")}:
        {currTime.milliseconds.toString().padStart(2, "0")}
      </p>
    </div>
  );
}

export default function LoadLevel() {
  const paramObj = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [level, setLevel] = useState([]);
  useEffect(() => {
    async function fetchData() {
      await axios.get(API + "/maps/id/" + paramObj.levelid).then((response) => {
        response.data.targets.forEach((target) => {
          target.isFound = false;
        });
        setLevel(response.data);
        setIsLoading(false);
      });
    }
    fetchData();
  }, [setLevel]);
  const targets = level.targets;
  const dimensions = level.dimensions;
  const [start, setStart] = useState(false);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const open = Boolean(anchorEl);

  // Event handlers

  const handleClick = (event) => {
    if (isRunning) {
      setAnchorEl(event.currentTarget);
      handleMouseMove(event);
    }
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = async (event) => {
    setAnchorEl(null);
    const selectedPerson = event.currentTarget.getAttribute("id");
    const targetArray = targets.filter(
      (target) => target.name === selectedPerson
    );
    const target = targetArray[0];
    const isFound = await comparePosition(target);
    if (isFound) {
      console.log(`You have found ${selectedPerson}`);
      target.isFound = true;
      isGameOver();
    } else {
      console.log(`You have not found ${selectedPerson}`);
    }
  };

  const handleMouseMove = (event) => {
    const bounding = event.target.getBoundingClientRect();
    const localX = event.clientX - bounding.left;
    const localY = event.clientY - bounding.top;

    setMousePosition({
      x: localX,
      y: localY,
    });
  };

  // Game handlers

  const startGame = () => {
    setStart(true);
    setIsRunning(true);
  };

  const submitScore = async (name) => {
    const result = await axios.post(API + "/highscores/new", {
      name: name,
      time: time,
      mapId: level.id,
    });
    console.log(result);
  };

  const isGameOver = () => {
    const remainingTargets = targets.filter(
      (target) => target.isFound === false
    );
    if (remainingTargets.length === 0) {
      stopTimer();
      const finalTime = getTime(time);
      console.log(
        `All targets found, game is over, you have completed the puzzle in:${finalTime.minutes} minutes, ${finalTime.seconds} seconds and ${finalTime.milliseconds} milliseconds`
      );
      setIsDialogOpen(true);
    } else {
      const targetNames = remainingTargets.map((target) => target.name);
      console.log(`Remaining targets: ${targetNames}`);
    }
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const comparePosition = async (target) => {
    const img = document.getElementById("game-image");
    const width = img.clientWidth;
    const height = img.clientHeight;
    const ratioX = width / dimensions.x;
    const ratioY = height / dimensions.y;
    const compareX = mousePosition.x / ratioX;
    const compareY = mousePosition.y / ratioY;
    const data = {
      targetId: target.id,
      x: compareX,
      y: compareY,
    };

    const result = await axios.post(API + "/targets/check-target/", data);

    return result.data;
  };

  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  return (
    <div
      style={{
        position: "relative",
        justifySelf: "flex-start",
        width: "100%",
        margin: "0 auto",
        display: "block",
      }}
    >
      {start ? (
        <>
          <Game
            level={level}
            open={open}
            handleClick={handleClick}
            handleMouseMove={handleMouseMove}
          />

          {/* Remove this line after youre done*/}
          <NewScore
            isOpen={isDialogOpen}
            setIsOpen={setIsDialogOpen}
            submitScore={submitScore}
          />
          <PopupMenu
            level={level}
            anchorEl={anchorEl}
            open={open}
            handleClose={handleClose}
            handleSelect={handleSelect}
            mousePosition={mousePosition}
          />
          <Timer isRunning={isRunning} time={time} setTime={setTime} />
        </>
      ) : (
        <LevelDescription level={level} startGame={startGame} />
      )}
    </div>
  );
}
