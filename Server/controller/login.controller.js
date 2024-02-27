const redis_service = require("../config/redis")
const { user_service } = require('../service')
exports.sign_in_user = async (req, res) => {
    const { email, password } = req.body
    try {
        if (!email) return res.status(400).json({ message: "Email is required." });
        if (!password) return res.status(400).json({ message: "Password is required." });

        const response = await user_service.sign_in_user(req);

        if (!response) return res.status(404).json({ message: "Email or Password is incorrect." });
        if (response.verified) {
            req.session.token = {
                uuid: response.uuid,
                access_token: response.access_token
            }
        }
        res.status(!response.verified ? 409 : 200).json(response);
    } catch (error) {
        console.log("error while signing in", error)
        res.status(error.status_code || 500).json({ error: error.message || "Internal server error" });
    }
}

exports.sign_up_user = async (req, res) => {
    try {
        const response = await user_service.initialize_user(req.body);

        if (!response) return res.status(404).json({ message: "User Not Created" });

        const res_obj = response.toJSON();

        res.status(201).json(res_obj);
    } catch (error) {
        console.log("error while signing up", error)
        res.status(error.status_code || 500).json({ error: error.message || "Internal server error" });
    }
}

exports.sign_out_user = async (req, res) => {
    const { token } = req.session
    console.log('req.session: ', req.session);
    // console.log('token: ', token);
    try {
        // console.log('token?.access_token: ', token?.access_token);
        const response = await redis_service.remove_session(token?.access_token || "");
        console.log('response: ', response);

        if (!response) return res.status(404).json({ message: "Session not found." });

        // const res_obj = response;
        req?.session?.destroy();
        res.status(201).json(response);
    } catch (error) {
        console.log("error while signing out ", error)
        res.status(error.status_code || 500).json({ error: error.message || "Internal server error" });
    }
}

exports.otp_verification = async (req, res) => {
    const { otp } = req.body
    const { token } = req.session
    try {
        const response = await redis_service.get_session(`${token.uuid}:${otp}`)

        if (!response.otp) return res.status(403).json({ message: "OTP Invalid" })

        await redis_service.set_session(`${token.uuid}:${otp}`, { otp, verified: true })

        res.status(200).json({ message: "OTP verified" })
    } catch (error) {
        console.log("error while otp verification ", error)
        res.status(error.status_code || 500).json({ error: error.message || "Internal server error" });
    }
}

exports.check_verification = async (req, res) => {
    const { key } = req.body
    try {
        const response = await redis_service.get_session(key)

        if (!response.verified) return res.status(403).json({ message: "OTP not verified" });

        const session_first = await redis_service.get_session(`${response.uuid}:1`)
        // const session_second = await redis_service.get_session(`${response.uuid}:2`)
        const access_token = `${response.uuid}:${session_first.uuid ? 2 : 1}`
        await redis_service.set_session(access_token, {
            uuid: response.uuid,
        })
        await redis_service.remove_session(key);
        res.session.token = {
            uuid: response.uuid,
            access_token
        }
        res.status(200).json({ message: "OTP verified" })
    } catch (error) {
        console.log("error while otp verification ", error)
        res.status(error.status_code || 500).json({ error: error.message || "Internal server error" });
    }
}