const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  nim: {
    type: DataTypes.INTEGER,
  },
  email: {
    type: DataTypes.STRING,
    validate: { isEmail: true },
  },
});

module.exports = User;
