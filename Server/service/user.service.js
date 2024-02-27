const { user_model, user_and_session_association } = require('../models')
const redis = require("../config/redis");
const { helper: { random_number }, constant: { session_state } } = require("../libs")
const session_service = require('./session.service')

exports.sign_in_user = async (payload) => {
    const { email, password } = payload.body;
    const res_obj = await user_model.findOne({ where: { email, password } })
    if (res_obj) {
        const response = res_obj?.toJSON()
        const session_first = await redis.get_session(`${response.uuid}:1`)
        console.log('session_first: ', session_first);
        const session_second = await redis.get_session(`${response.uuid}:2`)
        console.log('session_second: ', session_second);
        if (session_first?.uuid && session_second?.uuid) throw Object.assign(new Error("You already have two running sessions."), { status_code: 403 })
        else if (session_first?.uuid || session_second?.uuid) {
            console.log("there");

            const otp = random_number()
            await redis.set_session(`${response.uuid}:3`, {
                otp,
                verified: false,
                uuid: response.uuid
            })
            return { verified: false, access_token: `${response.uuid}:3` }
        }
        else {
            console.log("here");
            await session_service.add_session({
                user_id: response.id,
                ip_address: payload.ip,
                state: session_state.login
            })
            const access_token = `${response.uuid}:${response?.uuid ? 2 : 1}`
            await redis.set_session(access_token, {
                uuid: response.uuid,
            })
            return {
                uuid: response.uuid,
                access_token,
                verified: true,
            }
        }
    }
    return null
}

exports.get_user_by_id = async (user_id) => {
    const include = [
        {
            association: user_and_session_association,
            // attributes: [{ exclude: ["id", "user_id"] }]
        }
    ]
    return user_model.findOne({ where: { uuid: user_id }, include })
}


exports.initialize_user = async (payload) => {
    const include = [
        {
            association: user_and_session_association,
        }
    ]
    payload.sessions = [{
        ip_address: "asdasd",
        state: session_state.user_created
    }]
    return user_model.create(payload, { include })
}