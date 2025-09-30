const sequelize = require("../utils/db");
const { DataTypes } = require("sequelize");

const User = require("./user")(sequelize, DataTypes);
const Bus = require("./bus")(sequelize, DataTypes);
const Booking = require("./booking")(sequelize, DataTypes);

// Associations
User.hasMany(Booking, { foreignKey: "userId" });
Booking.belongsTo(User, { foreignKey: "userId" });

Bus.hasMany(Booking, { foreignKey: "busId" });
Booking.belongsTo(Bus, { foreignKey: "busId" });

sequelize.sync({ force: false })
  .then(() => console.log("Database & tables ready"))
  .catch(err => console.log("Error:", err));

module.exports = { User, Bus, Booking, sequelize };
