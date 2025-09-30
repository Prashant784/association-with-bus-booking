module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    seatNumber: { type: DataTypes.INTEGER, allowNull: false }
  });
  return Booking;
};
