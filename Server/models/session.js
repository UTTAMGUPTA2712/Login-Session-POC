'use strict';

const { sequelize } = require("../config/postgres");
const { Sequelize, DataTypes } = require("sequelize");
const { modal_name } = require('../libs/constant')

const session_model = sequelize.define(
    modal_name.session,
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "user",
                key: "id",
            },
        },
        ip_address: {
            type: DataTypes.STRING,
            allowNull: false
        },
        state: {
            type: DataTypes.ENUM("login", "logout", "user_created"),
            allowNull: false
        }
    },
    {
        paranoid: true,
        timestamps: true,
        underscored: true,
        tableName: modal_name.session,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
    }
)

module.exports = session_model