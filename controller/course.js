const course = require('../models/course');

// to create a new course
exports.createCourse = async (req, res) => {
    try {
        const { courseName, courseCode, description, credits } = req.body;

        const newCourse = await course.create({
            courseName,
            courseCode,
            description,
            credits
        });

        return res.status(201).json({
            message: "Course created",
            data: newCourse,
        });
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({
            message: "Server error",
        });
    }
};


// to get all courses
exports.getCourses = async (req, res) => {
    try {
        const courses = await course.find();

        return res.status(200).json({
            message: "Courses fetched successfully",
            data: courses,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error",
        });
    }
};

// to get course by id
exports.getCourseById = async (req, res) => {
    try {
        const courseData = await course.findById(req.params.id);

        if (!courseData) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message: "Course fetched successfully",
            data: courseData
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// to update course by id
exports.updateCourse = async (req, res) => {
    try {
        const updatedCourse = await course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message: "Course updated successfully",
            data: updatedCourse
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// to delete course by id
exports.deleteCourse = async (req, res) => {
    try {
        const deletedCourse = await course.findByIdAndDelete(req.params.id);

        if (!deletedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message: "Course deleted successfully",
            data: deletedCourse
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

