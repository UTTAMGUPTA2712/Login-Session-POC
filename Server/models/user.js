'use strict';

const { sequelize } = require("../config/postgres");
const { Sequelize, DataTypes } = require("sequelize");
const { modal_name } = require('../libs/constant')

const user_model = sequelize.define(
  modal_name.user,
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Name is required."
        },
        notNull: {
          msg: "Name is required."
        },
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: {
          msg: "Email is required."
        },
        notNull: {
          msg: "Email is required."
        },
        isEmail: {
          msg: "Email is Invalid."
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    paranoid: true,
    timestamps: true,
    underscored: true,
    tableName: modal_name.user,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
  }
)

module.exports = user_model