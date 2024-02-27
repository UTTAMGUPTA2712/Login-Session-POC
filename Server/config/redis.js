const { createClient } = require('redis');

const client = createClient();

client.on('error', err => console.log('Redis Client Error', err));
const connect_to_redis = async () => {
    await client.connect();
    global.redis_client = client;
    console.log("Redis Connected");
    return client;
}

const set_session = async (key, payload) => {
    try {
        const value = await client.hSet(key, "data", JSON.stringify(payload));
        await client.expireAt(key, parseInt((+new Date) / 1000) + parseInt(process.env.SESSION_TIME));
        return value;
    } catch (error) {
        throw error;
    }
}

const get_session = async (key) => {
    try {
        console.log('key: ', key);
        const result = await client.hGetAll(key);
        return result && result.data ? JSON.parse(result.data) : null;
    } catch (error) {
        throw error;
    }
}

const remove_session = async (key) => client.del(key);

module.exports = {
    connect_to_redis,
    set_session,
    get_session,
    remove_session
}