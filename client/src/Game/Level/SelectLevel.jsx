import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import gameData from "../../data/data.js";
import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000/";

function SelectLevel() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      await axios.get(API + "maps/all").then((response) => {
        setData(response.data);
        console.log(response.data);
      });
    }
    fetchData();
  }, [setData]);

  const LevelButton = ({ level }) => {
    return (
      <Button color="inherit" href={"/game/" + level.id} key={level.id}>
        {level.name}
      </Button>
    );
  };
  return (
    <>
      <h3>Select a level to play!</h3>
      <Box>
        {data.map((item, index) => (
          <LevelButton level={item} key={index} />
        ))}
      </Box>
    </>
  );
}

export default SelectLevel;
