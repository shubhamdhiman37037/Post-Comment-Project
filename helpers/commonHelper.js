const bcrypt = require("bcrypt");
const { success } = require("./response");
module.exports = {
  bcryptpass: async (password) => {
    try {
      const hashedPassword = await bcrypt.hash(password, 5);
      return hashedPassword;
    } catch (error) {
      console.log("error while encrypting", error);
      return res.status(500).json({ message: "error while encrypting", error });
    }
  },
  success: (res, message = "", body = {}) => {
    return res.status(200).json({
      success: true,
      message: message,
      body: body,
    });
  },
  failure: (res, message = "", body = {}) => {
    return res.status(404).json({
      success: false,
      message: message,
      body: body,
    });
  },
  serverErr: (res, message = "", body = {}) => {
    return res.status(500).json({
      success: false,
      message: message,
      body: body,
    });
  },
};
