const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/disciplina.controller');

router.get('/', ctrl.getAllSubjects);
router.get('/:id', ctrl.getSubjectById);
router.post('/', ctrl.createSubject);
router.put('/:id', ctrl.updateSubject);
router.delete('/:id', ctrl.deleteSubject);

module.exports = router;
