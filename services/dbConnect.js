const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("xyz", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

const conn = async () => {
  try {
    await sequelize.authenticate().then(async (data) => {
      await sequelize.sync({ alter: false });
      console.log("Connected successfully");
    });
  } catch (error) {
    console.log(`Error while Connecting with Database ${error}`);
  }
};

module.exports = { conn: conn, sequelize: sequelize };
