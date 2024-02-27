require('dotenv').config();
const cors = require("cors")
const express = require('express');
const app = express();
const RedisStore = require("connect-redis").default;

const http = require('http');
const session = require('express-session')
const { Server } = require("socket.io");
// const { connect_to_redis } = require('./config/redis');

const mongoSessionStore = require('connect-mongo');

app.use(cors({
    origin: 'http://localhost:3000', // allow to server to accept request from different origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true // allow session cookie from browser to pass through
}));

// database connection
require('./config/postgres')

// redis connection
const { connect_to_redis } = require('./config/redis');
const { random_number } = require('./libs/helper');
const { access } = require('fs');
global.redis_client = connect_to_redis()
app.use(session({
    // store: new RedisStore({ client: global.redis_client, prefix: 'session' }),
    store: mongoSessionStore.create({
        mongoUrl: "mongodb://localhost:27017/express-session",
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
}))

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

let users_sessions = {};
let verify_otp = {};
io.on('connection', (socket) => {
    console.log(`Userconnected ${socket.id}`);
    socket.on('login', (msg) => {
        const data = JSON.parse(msg);
        console.log('login,data: ', data);
        if (users_sessions[data.userId]) {
            users_sessions[data.userId] = [...(users_sessions[data.userId] || []), socket.id]
            const otp = random_number();
            verify_otp[data.userId] = otp;
            io.to(users_sessions[data.userId]).emit('otp-verify', true);
        } else {
            users_sessions[data.userId] = socket.id;
        }
    });

    socket.on('otp-submit', (msg) => {
        const data = JSON.stringify(msg);
        console.log('data: ', data);
        console.log('verify_otp[data.userId] == data.otp: ', verify_otp[data.userId] == data.otp);
        if (verify_otp[data.userId] == data.otp) {
            io.to(users_sessions[data.userId]).emit('login-success', JSON.stringify({ access_token: data.userId, verified: true }));
        } else {
            io.to(users_sessions[data.userId]).emit('login-success', false);
        };
        delete verify_otp[data.userId];
    });
    socket.on("user-join", (msg) => {
        const data = JSON.parse(msg);
        users_sessions[data.userId] = [...(users_sessions[data.userId] || []), socket.id]
        console.log('user-join: ' + data.userId);
    });
    socket.on("disconnected", (msg) => {
        const data = JSON.parse(msg);
        users_sessions[data.userId] = users_sessions[data.userId]?.filter((id) => id !== socket.id)
    })
});

server.listen(
    process.env.APP_PORT,
    () => {
        console.log("Server listening on port:", process.env.APP_PORT)
    }
);

module.exports = { io, users_sessions };