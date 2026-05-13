// // server.js

// const express = require("express");
// const path = require("path");

// const app = express();

// app.use(express.json());

// // Serve Frontend
// app.get("/", (req, res) => {
//     res.sendFile(path.join(__dirname, "index.html"));
// });

// // GET Request -> Fetch Users
// app.get("/users", (req, res) => {
//     res.json([
//         { id: 1, name: "Ganesh" },
//         { id: 2, name: "Rahul" }
//     ]);
// });

// // POST Request -> Add User
// app.post("/users", (req, res) => {
//     res.json({
//         message: "User Added Successfully"
//     });
// });

// // PUT Request -> Update User
// app.put("/users/1", (req, res) => {
//     res.json({
//         message: "User Updated Successfully"
//     });
// });

// // DELETE Request -> Delete User
// app.delete("/users/1", (req, res) => {
//     res.json({
//         message: "User Deleted Successfully"
//     });
// });

// // Start Server
// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

// server.js



const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// Dummy Database
let users = [
    { id: 1, name: "Ganesh" },
    { id: 2, name: "Rahul" }
];

// Serve Frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});


// GET All Users
app.get("/users", (req, res) => {
    res.json(users);
});


// ADD New User
app.post("/users", (req, res) => {

    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.json({
        message: "User Added Successfully",
        user: newUser
    });
});


// UPDATE User Dynamically
app.put("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    user.name = req.body.name;

    res.json({
        message: "User Updated Successfully",
        user
    });
});


// DELETE User Dynamically
app.delete("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    users = users.filter(u => u.id !== id);

    res.json({
        message: "User Deleted Successfully"
    });
});


// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});