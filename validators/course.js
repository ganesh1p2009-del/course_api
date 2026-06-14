const { body } = require('express-validator');

const createCourseValidator = [

    body('courseName').notEmpty().withMessage('course name is required'),

    body('courseCode').notEmpty().withMessage('course code is required')
    .isInt({min :1}).withMessage('course code must be a positive integer'),

    body('description').notEmpty().withMessage('description is required'),

    body('credits').notEmpty().withMessage('credits are required')
    .isInt().withMessage("credits must be integers")
];

module.exports = {
    createCourseValidator,
}
