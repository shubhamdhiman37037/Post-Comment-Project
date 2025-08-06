const Seqelize = require("sequelize");
const sequelize = require("../services/dbConnect").sequelize;

module.exports = {
  userModel: require("../model/userModel")(
    Seqelize,
    sequelize,
    Seqelize.DataTypes
  ),
  postModel: require("../model/postModel")(
    Seqelize,
    sequelize,
    Seqelize.DataTypes
  ),
  comntModel: require("../model/comntModel")(
    Seqelize,
    sequelize,
    Seqelize.DataTypes
  ),
};
