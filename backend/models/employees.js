const  mongoose = require('mongoose');


const employeeSchema = new mongoose.Schema({
    id: Number,
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    phone_number: {
        type: String,
        required: true,
        unique: true,
    },
    department: {
        type: String,
        required: true,
    },
    position: {
        type: String,
        required: true,
    },
    salary:{
        type: Number,
        required: true,
    },
    hire_date: {
        type: Date,
        required: true,
    },
    status:{
        type: String,
        required: true,
        default: 'active',
    },
    created_at: {
        type: Date,
        required: true,
        default: Date.now,
    },
    updated_at: {
        type: Date,
        default: Date.now,
    }

})

const Employee = mongoose.models.Employee || mongoose.model('Employee', employeeSchema);

module.exports = Employee;