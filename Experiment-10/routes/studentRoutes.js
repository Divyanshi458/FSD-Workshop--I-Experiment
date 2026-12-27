import express from "express";
import Student from "../models/student.js";

const router = express.Router();

// POST: Add student
router.post("/", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            message: "Student added successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET: Get all students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT: Update student
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete student
router.delete("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;