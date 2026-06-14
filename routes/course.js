const express = require('express');
const router = express.Router();
const courseController = require('../controller/course');
const { createCourseValidator } = require('../validators/course');

router.post('/create', createCourseValidator, courseController.createCourse);
router.get('/all', courseController.getCourses);
router.get('/:id', courseController.getCourseById);
router.put('/:id', courseController.updateCourse);
router.delete('/:id',courseController.deleteCourse);
module.exports = router;
