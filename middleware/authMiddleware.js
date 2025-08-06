const jwt = require("jsonwebtoken");
const Model = require("../model/index");
const Response = require("../helpers/response");
const { failure, serverErr } = require("../helpers/commonHelper");
module.exports = {
  auth: async (req, res, next) => {
    try {
      const token = req.headers && req.headers.authorization;

      if (!token) {
        res.send("Token required");
      } else {
        let newToken =
          token && token.startsWith("Bearer") ? token.split(" ")[1] : token;
        const verified = jwt.verify(newToken, "123@4");

        if (verified) {
          let response = await Model.userModel.findOne({
            where: {
              id: verified.id,
            },
            raw: true,
          });
          req.user = response;
          next();
        } else {
          // Access Denied
          return failure(res, Response.server.serverErr, error);
        }
      }
    } catch (error) {
      console.log(error);
      return serverErr(res, Response.server.serverErr, error);
    }
  },
};
