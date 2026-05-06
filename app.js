const express = require("express");
const app = express();

const Student = require("./models/Student");

app.use(express.json());

/* ---------------- CREATE ---------------- */
app.post("/students", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* ---------------- READ ---------------- */
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

/* ---------------- UPDATE ---------------- */
app.put("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* ---------------- DELETE ---------------- */
app.delete("/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

/* ---------------- TEST ROUTE ---------------- */
app.get("/", (req, res) => {
    res.send("Student API Working 🚀");
});

module.exports = app;