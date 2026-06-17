const { DataTypes } = require("sequelize");
const bcrypt = require("bcryptjs");
const {sequelize} = require("../config/db");


const User = sequelize.define("User",
  {
    user_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
       primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },

  },
);

module.exports = User;