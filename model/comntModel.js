module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "comments",
    {
      ...require("./core")(Sequelize, DataTypes),
      postId: {
        type: DataTypes.CHAR(36),
        defaultValue: null,
      },
      userId: {
        type: DataTypes.CHAR(36),
        defaultValue: null,
      },
      comment: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      commentId: {
        type: DataTypes.CHAR(36),
        defaultValue: null,
      },
    },
    { tableName: "comments" }
  );
};
