const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));


const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", studentSchema);

// POST - Add Student
app.post("/students", async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// GET - Get All Students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully",
            data: students
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT - Update Student
app.put("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE - Delete Student
app.delete("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

mongoose.connection.once("open", () => {
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
});