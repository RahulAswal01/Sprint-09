const express = require("express");
const {
  getAllUser,
  getSingleUser,
  createUser,
  updateUser,
  deleteUser,
  deleteAllUser,
} = require("../controller/defineApi");
const { loginUser } = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/getAllUser", getAllUser);
router.post("/getSingleUser", getSingleUser);
router.delete("/deleteUser", deleteUser);
router.put("/updateUser", updateUser);
router.post("/loginUser", loginUser);
router.post("/createUser", createUser);
router.delete("/deleteAllUser", deleteAllUser);

module.exports = router;
