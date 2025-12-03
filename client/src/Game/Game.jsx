import { Outlet } from "react-router";

export default function Game(props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <h1>Wheres Wally?!</h1>
      <Outlet />
    </div>
  );
}
