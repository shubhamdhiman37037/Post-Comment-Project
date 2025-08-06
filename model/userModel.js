module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "users",
    {
      ...require("./core")(Sequelize, DataTypes),
      name: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      email: {
        type: DataTypes.STRING(150),
        defaultValue: null,
      },
      password: {
        type: DataTypes.STRING(150),
        defaultValue: null,
      },
    },
    { tableName: "users" }
  );
};
