import App from "../App";
import Home from "../Home";
import { Game } from "../Game";
import Highscores from "../components/Highscores";
import { SelectLevel, LoadLevel } from "../Game/Level";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "high-scores", element: <Highscores /> },
      {
        path: "game",
        element: <Game />,
        children: [
          { path: "select-level", element: <SelectLevel /> },
          { path: ":levelid", element: <LoadLevel /> },
        ],
      },
    ],
  },
];

export default routes;
