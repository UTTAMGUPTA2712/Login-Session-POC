const { user_service } = require("../service")

exports.get_user_by_id = async (req, res) => {
    const { user_id } = req.params
    try {
        const response = await user_service.get_user_by_id(user_id);
        if (!response) res.status(404).json({ message: "User not found." });
        res.status(200).json(response.toJSON());
    } catch (error) {
        console.log("error while signing in", error)
        res.status(500).json({ message: "ERROR" });
    }
}