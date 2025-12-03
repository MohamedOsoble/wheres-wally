const express = require("express");
const cors = require("cors");
const routes = require("./routes");

// initialize app
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use("/maps", routes.maps);
app.use("/targets", routes.targets);
app.use("/highscores", routes.highscores);
app.use("/assets", express.static("assets"));
app.use("/", (req, res, next) => {
  return res.send("Invalid API Endpoint");
});

const PORT = 3000;

app.listen(PORT, (error) => {
  if (error) {
    console.error(error);
    throw error;
  }
  console.log(`Express app is live and listening on Port: ${PORT}`);
});
