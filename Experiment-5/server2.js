const express = require("express");
const app = express();

app.use(express.json());

// Temporary Students database
let Students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Aman", age: 22 }
];

// GET - Display all Students
app.get("/Students", (req, res) => {
    res.status(200).json({
        message: "All Students fetched successfully",
        data: Students
    });
});

// POST - Add a new Student
app.post("/Students", (req, res) => {
    const newStudent = {
        id: Students.length
            ? Math.max(...Students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        age: req.body.age
    };

    Students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        data: newStudent
    });
});

// PUT - Update Student
app.put("/Students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = Students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name ?? student.name;
    student.age = req.body.age ?? student.age;

    res.status(200).json({
        message: "Student updated successfully",
        data: student
    });
});

// DELETE - Delete Student
app.delete("/Students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = Students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    Students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});