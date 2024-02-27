require('dotenv').config();
const cors = require("cors")
const express = require('express');
const app = express();
const { random_number } = require('./libs/helper');

const http = require('http');
const session = require('express-session')
const { Server } = require("socket.io");
// const { connect_to_redis } = require('./config/redis');
const sharedsession = require('express-socket.io-session');

const mongoSessionStore = require('connect-mongo');

app.use(cors({
    origin: 'http://localhost:3000', // allow to server to accept request from different origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true // allow session cookie from browser to pass through
}));

const sessionMiddleware = session({
    store: mongoSessionStore.create({
        mongoUrl: process.env.MONGO_URI,
        ttl: 14 * 24 * 60 * 60, // save session 14 days
    }),
    secret: process.env.SESSION_SECRET_KEY,
    resave: false,
    credentials: true,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 3, // 3 hours
    }
})

// database connection
require('./config/postgres')

// redis connection
// const { connect_to_redis } = require('./config/redis');
const redis = require("./config/redis");
global.redis_client = redis.connect_to_redis()

app.use(sessionMiddleware)
app.use(express.json({ limit: "50mb", extended: true }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use('/', require('./routes'));
app.use(function (req, res) {
    res.status(500).json({ error: "no such route exist!" });
});

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        credentials: true
    }
});
let users_sessions = [];
let verify_otp = {};
let user_session = {};

// io.engine.use(sessionMiddleware);
io.use(sharedsession(sessionMiddleware, { autoSave: true }));

io.on('connection', (socket) => {
    console.log(`Userconnected ${socket.id}`);
    users_sessions.push(socket.id)
    socket.on('login', (msg) => {
        const data = JSON.parse(msg);
        const otp = random_number();
        verify_otp[data.userId] = otp;
        user_session[`${socket.id}`] = { userId: data.userId, otp: otp, user: socket.id };
        io.to(socket.id).emit('otp-show', { otp });
        console.log('users_sessions: ', users_sessions);
        io.to(users_sessions).emit('otp-verify', true);
    });

    socket.on('otp-submit', async (data) => {
        if (verify_otp[data.userId] == data.otp) {
            const user = Object.keys(user_session).filter((obj) => {
                return user_session[obj].userId === data.userId
            });
            const session_first = await redis.get_session(`${data.userId}:1`)
            let access_token = `${data.userId}:${session_first?.uuid ? 2 : 1}`
            await redis.set_session(access_token, {
                uuid: data.userId,
            });
            const token = { access_token: access_token, verified: true, uuid: data.userId }
            const session = socket.handshake.session;

            session.token2 = token;
            session.save();
            io.to(user).emit('login-success', JSON.stringify(token));
        }
        delete verify_otp[data.userId];
    });

    socket.on("disconnected", (msg) => {
        users_sessions = users_sessions?.filter((id) => id !== socket.id)
    })
});

server.listen(
    process.env.APP_PORT,
    () => {
        console.log("Server listening on port:", process.env.APP_PORT)
    }
);

module.exports = { io, users_sessions };