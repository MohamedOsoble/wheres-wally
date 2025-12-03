import "./App.css";

function Home() {
  return (
    <>
      <div></div>
      <h1>Wheres Wally?</h1>
      <div className="card">
        <p>
          A very basic game of "Where's Wally" or "Where's Waldo", depending on
          where you are in the world.
        </p>
        <p>
          To select a map to play, please click{" "}
          <a href="/game/select-level">here</a> or use the navigation header
          above...
        </p>
      </div>
    </>
  );
}

export default Home;
