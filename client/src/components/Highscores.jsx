import data from "../data/data";
import Tabs from "./Tabs";
import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:3000";

export default function Highscores() {
  const [highscores, setHighscores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      await axios.get(API + "/highscores/all").then((response) => {
        setHighscores(response.data);
        setIsLoading(false);
      });
    }
    fetchData();
  }, [setHighscores]);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  return (
    <div>
      <h1>High scores!</h1>
      <Tabs highscores={highscores} />
    </div>
  );
}
