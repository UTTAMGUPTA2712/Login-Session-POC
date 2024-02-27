'use strict';

/** @type {import('sequelize-cli').Migration} */
const { modal_name } = require('../libs/constant')

module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable(modal_name.session, {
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
      },
      createdAt: {
        type: DataTypes.DATE,
        field: "created_at",
        defaultValue: DataTypes.literal("CURRENT_TIMESTAMP"),
        allowNull: false,
      },
      updatedAt: {
        type: DataTypes.DATE,
        field: "updated_at",
        defaultValue: DataTypes.literal("CURRENT_TIMESTAMP"),
        allowNull: false,
      },
      deletedAt: {
        type: DataTypes.DATE,
        field: "deleted_at",
        allowNull: true,
      },
    });
  },

  async down(queryInterface, DataTypes) {
    await queryInterface.dropTable(modal_name.session);
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_session_state"');
  }
};
