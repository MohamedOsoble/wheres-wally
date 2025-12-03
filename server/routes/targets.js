const { Router } = require("express");
const controller = require("../controllers/targets");

const router = Router();

router.post("/check-target", controller.checkTarget);

module.exports = router;
