const { Router } = require("express");
const controller = require("../controllers/highscores");

const router = Router();

router.get("/all", controller.getAllHighscores);
router.get("/by-map/:mapId", controller.getMapHighscore);
router.post("/new", controller.newHighscore);

module.exports = router;
