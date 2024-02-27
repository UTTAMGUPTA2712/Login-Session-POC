'use strict';
const { Sequelize } = require('sequelize');
const config = require('./config.js')[process.env.NODE_ENV || 'development'];

const sequelize = new Sequelize(config)

const connect_to_postgres = async () => {
    await sequelize.authenticate()
    console.log("Connected to postgres.");
}
connect_to_postgres()

module.exports = {
    connect_to_postgres,
    sequelize
};
