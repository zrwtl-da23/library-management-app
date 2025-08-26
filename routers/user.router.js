const { Router } = require("express");
const { signUpHandler } = require("../controllers/user.controller");

const router = Router();

router.route("/").post(signUpHandler);

module.exports = router;