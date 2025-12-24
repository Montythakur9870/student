const express = require('express');
const router = express.Router();
const { 
    createSaveStudent, 
    getAllStudents, 
    loginStudent, 
    updateStudent, 
    deleteStudent 
} = require('../Controller/studentController'); 

router.get('/', getAllStudents);
router.post('/', createSaveStudent);
router.post('/login', loginStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;