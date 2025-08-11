const User = require("../model/UserModel");

// login api
const loginUser = (req, res) => {
    const { email, password } = req.body;

    // basic validation to check the input fields
    if (!email || !password) {
        return res.status(400).json({ message: "Both fields are required" });
    }

    const loginuser = User.find(data => data.email === email && data.password === password);

    if (loginuser) {
        res.status(200).json({
            message: "Login successful",
            user: { id: loginuser.id, name: loginuser.name, role: loginuser.role }
        });
    }else{
        res.status(401).json({message: "Bad credentials"});
    }
}

// get api
const getAllusers = (req, res) => {
    res.status(200).json(User);
}

// post api -> register api
const createUser = (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Both fields are required" });
    }
    const newUser = {
        id: User.length ? User[User.length - 1].id + 1 : 1,
        name,
        email,
        password,
        role
    };
    User.push(newUser);
    res.status(201).json({ message: "User created successfully" });
}

const editUser = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    // condition to match the id and existing data
    const user = User.find(data => data.id === id);

    // condition for edit logic
    if (user) {
        user.name = name ?? user.name;
        user.email = email ?? user.email;
        res.status(200).json({ message: "User details updated" });
    } else {
        res.status(404).json({ message: "User not found" });
    }
}

const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const index = User.findIndex(data => data.id === id);

    if (index !== -1) {
        const deletedUser = User.splice(index, 1);
        res.status(200).json({ message: "User deleted" });
    } else {
        res.status(404).json({ message: "User not found" });
    }
}

module.exports = { getAllusers, createUser, editUser, deleteUser, loginUser };