const express = require("express");
const {getallTasks, gettaskbyId, createTask, updateTask, deleteTask} = require("../controller/TaskController");

const router = express.Router();

router.get("/tasks", getallTasks);
router.get("/tasks/:id", gettaskbyId);
router.post("/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

module.exports = router;