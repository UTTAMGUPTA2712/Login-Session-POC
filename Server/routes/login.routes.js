const router = require("express").Router()
const { login_controller } = require('../controller')

router.post("/sign-in", login_controller.sign_in_user);
router.post("/sign-up", login_controller.sign_up_user);
router.get("/sign-out", login_controller.sign_out_user);
router.post("/otp-verification", login_controller.otp_verification);
router.post("/check-verification", login_controller.check_verification);

module.exports = router