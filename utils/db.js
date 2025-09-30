const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("association_busbooking", "root", "12345", {
  host: "localhost",
  dialect: "mysql"
});

module.exports = sequelize;
