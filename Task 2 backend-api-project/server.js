const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Users array
let users = [];

// Home route
app.get("/", (req, res) => {
    res.send("Backend Server Running 🚀");
});

// GET all users
app.get("/users", (req, res) => {
    res.json(users);
});

// POST create user
app.post("/users", (req, res) => {

    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name: name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });

});

// PUT update user
app.put("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const { name } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = name;

    res.json({
        message: "User updated successfully",
        user
    });

});
// DELETE user
app.delete("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    users = users.filter(user => user.id !== id);

    res.json({
        message: "User deleted successfully"
    });

});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});