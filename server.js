
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to DevOps Internship",
        status: "Backend running successfully"
    });
});

app.get("/api/students", (req, res) => {
    res.json([
        { id: 1, name: "Arun", course: "DevOps" },
        { id: 2, name: "Rahul", course: "Cloud Computing" },
        { id: 3, name: "David", course: "AWS" }
    ]);
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running on port ${PORT}`);
});
