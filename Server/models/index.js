exports.user_model = require('./user')
exports.session_model = require('./session')

// associations
exports.user_and_session_association = this.user_model.hasMany(this.session_model, { foreignKey: "user_id", sourceKey: "id", as: "sessions" })
exports.session_and_user_association = this.session_model.belongsTo(this.user_model, { foreignKey: "id", sourceKey: "user_id", as: "user" })