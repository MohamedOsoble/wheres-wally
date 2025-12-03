const { Router } = require("express");
const controller = require("../controllers/maps");

const router = Router();

router.get("/all", controller.allMaps);
router.get("/id/:id", controller.getMap);

module.exports = router;
