const Model = require("../model/index");
const helper = require("../helpers/validation");
const Response = require("../helpers/response");
const bcrypt = require("bcrypt");
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const { success } = require("../helpers/commonHelper");
const { bcryptpass, serverErr } = require("../helpers/commonHelper");
const model = require("../model/index");
const { where } = require("sequelize");

Model.userModel.hasMany(Model.postModel, { foreignKey: "userId" });
Model.postModel.hasMany(Model.comntModel, { foreignKey: "postId" });
module.exports = {
  signUpUser: async (req, res) => {
    try {
      const schema = Joi.object({
        name: Joi.string().alphanum().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const hashedPassword = await bcryptpass(payload.password);
      const objSave = {
        name: payload.name,
        email: payload.email,
        password: hashedPassword,
      };
      Model.userModel.create(objSave);
      return success(res, Response.success.signUp);
    } catch (error) {
      console.log(error);
      return serverErr(res, Response.server.serverError, error);
    }
  },
  loginUser: async (req, res) => {
    try {
      const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const user = await Model.userModel.findOne({
        where: { email: payload.email },
        raw: true,
      });

      if (!user) {
        return failure(res, Response.failure.notFound);
      }

      const isMatch = await bcrypt.compare(payload.password, user.password);

      if (isMatch) {
        let data = {
          time: Date(),
          id: user.id,
        };

        const token = jwt.sign(data, "123@4");

        return success(res, "User loggedin Successfully", token);
      } else {
        return serverErr(res, Response.server.password, error);
      }
    } catch (error) {
      console.log(error);
      return serverErr(res, Response.server.serverError, error);
    }
  },
  addPost: async (req, res) => {
    try {
      const schema = Joi.object({
        title: Joi.string().alphanum().min(3).max(30).required(),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const objSave = {
        title: payload.title,
        userId: req.user.id,
      };

      await Model.postModel.create(objSave);
      return success(res, Response.success.Post);
    } catch (error) {
      console.log(error);
      return serverErr(res, Response.server.serverError, error);
    }
  },

  addCmnt: async (req, res) => {
    try {
      const schema = Joi.object({
        comment: Joi.string().alphanum().min(3).max(30).required(),
        postId: Joi.required(),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const objSave = {
        postId: payload.postId,
        userId: req.user.id,
        comment: payload.comment,
      };
      await Model.comntModel.create(objSave);
      return success(res, Response.success.Comment);
    } catch (error) {
      return serverErr(res, Response.server.serverError, error);
    }
  },
  comntOncomnt: async (req, res) => {
    try {
      const schema = Joi.object({
        comment: Joi.string().alphanum().min(3).max(30).required(),
        postId: Joi.required(),
        commentId: Joi.required(),
      });
      const payload = await helper.validationJoi(req.body, schema);
      const objSave = {
        postId: payload.postId,
        userId: req.user.id,
        comment: payload.comment,
        commentId: payload.commentId,
      };
      await Model.comntModel.create(objSave);
      return success(res, Response.success.Comment);
    } catch (error) {
      console.log(error);
      return serverErr(res, Response.server.serverError, error);
    }
  },
  showData: async (req, res) => {
    try {
      let result = await Model.userModel.findOne({
        where: { id: req.user.id },
        include: [
          {
            model: Model.postModel,
            include: [
              {
                model: Model.comntModel,
                where: { commentid: null },
              },
            ],
          },
        ],
      });
      return success(res, Response.success.postData, result);
    } catch (error) {
      console.log(error);
    }
  },
};
