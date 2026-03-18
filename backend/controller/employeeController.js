const Employee = require('../models/employees');
const mongoose = require('mongoose')


const createEmployee = async (req, res) => {
    try {
        const { first_name, last_name, email, phone_number, department, position, salary, hire_date } = req.body;

        if (!first_name || !last_name || !email || !phone_number || !department || !position || !salary || !hire_date) {
            return res.status(400).json({ message: "Please enter all the required fields" });
        }

        const existingEmployee = await Employee.findOne({ email });
        if (existingEmployee) { 
            return res.status(400).json({ message: "Email already exists!" });
        }

        const employee = await Employee.create({
            first_name, 
            last_name, 
            email, 
            phone_number, 
            department, 
            position, 
            salary,
            hire_date
        });

        return res.status(201).json({
            message: "Employee Successfully created!",
            employee
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getEmployee = async (req, res) => {
    try {
        const employee = await Employee.find()

        return res.status(200).json({
            count: employee.length,
            employee

        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params

        const employee = await Employee.find(id)
        
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            })
        }

        return res.status(200).json({
            employee
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)){
            return res.status(500).json({
                message: "Invalid employee ID"
            })
            
        }

        const existingEmployee = Employee.findById(id)

        if(!existingEmployee){
            return res.status.json(500)({
                message: "Employee does't exist"   
            })
        }

        const updateEmployee = await Employee.findByIdAndUpdate(
            id, 
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        return res.status(200).json({
            message: "Employee Successfully Updated",
            employee: updateEmployee
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid employee ID format"
            });
        }

        const existingEmployee = await Employee.findById(id);

        if (!existingEmployee) {
            return res.status(404).json({
                message: "Employee doesn't exist"   
            });
        }

        const deletedEmployee = await Employee.findByIdAndDelete(id);
        
        if (!deletedEmployee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        return res.status(200).json({
            message: "Employee Successfully Deleted",
            employee: deletedEmployee
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createEmployee, getEmployee, getEmployeeById, updateEmployee, deleteEmployee
};