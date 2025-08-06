const express = require("express");
const userController = require("../controllers/userController");
const { auth } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/addUser", userController.signUpUser);
router.post("/login", userController.loginUser);
router.post("/addPost", auth, userController.addPost);
router.post("/addCmnt", auth, userController.addCmnt);
router.post("/Cmnt", auth, userController.comntOncomnt);
router.get("/data", auth, userController.showData);
module.exports = router;
