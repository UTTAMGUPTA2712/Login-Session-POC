const router = require("express").Router()

router.get("/", async (req, res) => {
    res.status(200).json({ message: "Login Session Route Working" });
})
router.get("/sessions", async (req, res) => {
    console.log('session: ');
    console.log('req.session: ', req.session);
    res.status(200).send(req.session)
});
router.use('/login', require('./login.routes'));
router.use('/user', require('./user.routes'));

module.exports = router