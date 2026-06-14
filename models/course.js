const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    courseName: String,
    courseCode: Number,
    description: String,
    credits: Number,
}, {
    timestamps: true,
    collection: 'course_coll',
});

const course = mongoose.model('course_coll', courseSchema);

module.exports = course;
