const Student = require('../models/studentModel');

const getStudents = async (req, res) => {
    const students = await Student.find();
    res.json(students);
};

const createStudent = async (req, res) => {
    const { name, email, grade } = req.body;
    const student = await Student.create({ name, email, grade });
    res.status(201).json(student);
};

module.exports = { getStudents, createStudent };