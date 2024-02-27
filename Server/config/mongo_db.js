const mongoose = require('mongoose');


async function connect_to_mongo_db() {
    await mongoose.connect(`${process.env.MOONGOOSE_CONNECTION_STRING}`, {
        dbName: process.env.DATABASE_NAME
    });
    console.log("MongoDB Connected");
}
module.exports = {
    connect_to_mongo_db
}