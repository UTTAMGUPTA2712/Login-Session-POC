const router = require("express").Router()
const { user_controller } = require('../controller')

router.get("/:user_id", user_controller.get_user_by_id);

module.exports = router