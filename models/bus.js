module.exports = (sequelize, DataTypes) => {
  const Bus = sequelize.define("Bus", {
    busNumber: { type: DataTypes.STRING, allowNull: false },
    totalSeats: { type: DataTypes.INTEGER, allowNull: false },
    availableSeats: { type: DataTypes.INTEGER, allowNull: false }
  });
  return Bus;
};
