const express = require("express");
const router = express.Router();
const {
  createTask,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskControllers");
const  isLoggedin  = require("../middlewares/isLoggedin");

router.post("/", isLoggedin, createTask);
router.get("/", isLoggedin, getTask);
router.put("/:id", isLoggedin, updateTask);
router.delete("/:id", isLoggedin, deleteTask);

module.exports = router;
