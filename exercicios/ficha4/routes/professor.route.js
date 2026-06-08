const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/professor.controller');

router.get('/', ctrl.getAllTeachers);
router.get('/:id', ctrl.getTeacherById);
router.post('/', ctrl.createTeacher);
router.put('/:id', ctrl.updateTeacher);
router.delete('/:id', ctrl.deleteTeacher);

module.exports = router;
