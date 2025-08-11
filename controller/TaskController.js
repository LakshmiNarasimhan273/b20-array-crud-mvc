const taskModel = require("../model/TaskModel");

// get all tasks
// get task by ID
// create task
// update task
// delete task

// GET ALL TASK
const getallTasks = (req, res) => {
    res.status(200).json(taskModel);
}

// GET TASK BY ID
const gettaskbyId = (req, res) => {
    const id = parseInt(req.params.id);
    const task = taskModel.find(data => data.id === id);

    if (task) {
        res.status(200).json(task);
    } else {
        res.status(404).json({ message: "Task not found" });
    }
}

// POST TASK
const createTask = (req, res) => {
    const { title, description, status } = req.body;

    if (!title || !description || !status) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newTask = {
        id: taskModel.length ? taskModel[taskModel.length - 1].id + 1 : 1,
        title,
        description,
        status
    }
    taskModel.push(newTask);
    res.status(201).json(newTask);
}

// UPDATE TASK
const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const { title, description, status } = req.body;
    const task = taskModel.find(data => data.id === id);
    // findByIdAndUpdate
    // logic
    if (task) {
        task.title = title ?? task.title;
        task.description = description ?? task.description;
        task.status = status ?? task.status;
        res.status(200).json({ message: "Task updated", task });
    } else {
        res.status(404).json({ message: "Task not found" });
    }
}

// DELETE TASK
const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);
    const task = taskModel.findIndex(data => data.id === id);
    // findByIdAndDelete
    if(task !== -1){
        const deletedTask = taskModel.splice(task, 1);
        res.status(200).json(deletedTask[0]);
    }else{
        res.status(404).json({message: "Task not found"});
    }
}

module.exports = { getallTasks, gettaskbyId, createTask, updateTask, deleteTask };