const { session_model } = require("../models")

exports.add_session = async (payload) => {
    return session_model.create(payload);
}