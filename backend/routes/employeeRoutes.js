const express = require('express')
const router = express.Router()
const employeeController = require('../controller/employeeController')

router.post('/createEmployee', employeeController.createEmployee)
router.get('/getEmployee', employeeController.getEmployee)
router.get('/:id', employeeController.getEmployeeById)
router.put('/:id', employeeController.updateEmployee)
router.delete(':id', employeeController.deleteEmployee)

module.exports = router;