const express = require("express");
const cors = require("cors");
const { validateCreationData, parseIdParam } = require("./middlewares/validation");

const PORT = process.env.PORT || 4000;

const app = express();

app.use(cors());
app.use(express.json());

const tasks = [];

app.get("/api/tasks", (req, res) => {
    return res.status(200).json(tasks);
});

app.post("/api/tasks", validateCreationData({withId: true}), (req, res) => {
    const { id, title, description, completed, priority } = req.body;
    const existingTask = tasks.find(task => task.id === id);
    if(existingTask) return res.status(400).json({message: "Provide another id!"}); 

    const newTask = {
        id,
        title,
        description,
        completed,
        createdAt: new Date().toISOString(),
        priority
    }
    tasks.push(newTask);
    return res.status(201).json(newTask);
});

app.put("/api/tasks/:id", parseIdParam, validateCreationData(), (req, res) => {
    const taskIdx = tasks.findIndex((task) => task.id === req.params.id);
    if (taskIdx !== -1) {
        const { title, description, completed, priority } = req.body;
        tasks[taskIdx] = {
            ...tasks[taskIdx],
            id: req.params.id,
            title,
            description,
            completed,
            priority,
        }
        return res.status(200).json(tasks[taskIdx]);
    }
    return res.status(404).json({message: "Task not found"});
});

app.delete("/api/tasks/:id", parseIdParam, (req, res) => {
    const taskIdx = tasks.findIndex((task) => task.id === req.params.id);
    if(taskIdx !== -1) {
        tasks.splice(taskIdx, 1);
        return res.sendStatus(204);
    }
    return res.status(404).json({ message: "Task not found!" });
});

app.patch("/api/tasks/:id/toggle", parseIdParam, (req, res) => {
    const taskToToggle = tasks.find((task) => task.id === req.params.id);
    if(taskToToggle) {
        taskToToggle.completed = !taskToToggle.completed;
        return res.status(200).json(taskToToggle);
    }
    return res.status(404).json({message: "Task not found"});
});

app.use((err, req, res, next) => {
    const statusCode = err.status || err.statusCode || 500;
    return res.status(statusCode).json({ status: "error", message: "Something went wrong" })
})

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT} ...`);
});