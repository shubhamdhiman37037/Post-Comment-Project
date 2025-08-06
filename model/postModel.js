module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "posts",
    {
      ...require("./core")(Sequelize, DataTypes),
      userId: {
        type: DataTypes.CHAR(36),
        defaultValue: null,
      },
      title: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
    },
    { tableName: "posts" }
  );
};
