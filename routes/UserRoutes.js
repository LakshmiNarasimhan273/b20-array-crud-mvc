const express = require("express");
const router = express.Router();

const {getAllusers, createUser, editUser, deleteUser, loginUser} = require("../controller/UserController");

router.get("/users", getAllusers); 
router.post("/users/add", createUser);
router.put("/users/edit/:id", editUser);
router.delete("/users/:id", deleteUser);

router.post("/auth/login", loginUser);

module.exports = router;