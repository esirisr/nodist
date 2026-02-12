const mongoose = require('mongoose');
const studentSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    grade: { type: String, required: true }
}, { timestamps: true });
module.exports = mongoose.model('Student', studentSchema);