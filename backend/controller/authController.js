const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv')

dotenv.config();

JWT_SECRETE = process.env.JWT_SECRETE;


const Register = async (req, res) => {

    try{
        const { name, email, password, confirmPassword, phoneNumber } = req.body;

        if (!name || !password || !confirmPassword || !phoneNumber) {
            return res.status(400).json({
                error: 'Please enter all the required fields',
            })
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                error: 'Passwords do not match',
            })
        }

        const phone = /^(\+2519\d{8}|09\d{8})$/;

        if(!phone.test(phoneNumber)) {
            return res.status(400).json({
                error: 'Please enter a valid phone number',
            })
        }

        const normalizeEmail = email.toLowerCase()
        const existingUser = await User.findOne({ email: email})

        if (existingUser) {
            return res.status(400).json({
                error: 'Email already exists',
            })
        }

        const existingPHone = await User.findOne({ phoneNumber: phoneNumber })
        if (existingPHone) {
            return res.status(400).json({
                error: 'Phone number already exists'
            })
        }


        const salt = await  bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)


        const createUser = await User.create({
            name,
            password: hashPassword,
            email: email,
            phoneNumber,
        })

        const token = jwt.sign(
            {
            userId: createUser._id
        },
            JWT_SECRETE,
            {
                expiresIn: '1h'
            }
        )

        return res.status(201).json({
            message: 'Account created successfully',
            token,
            user:{
                id: createUser._id,
                name: createUser.name,
                email: createUser.email,
                phoneNumber: createUser.phoneNumber
            }

        })


    }catch(err){
        return res.status(501).json({
            err: err.message
        })
    }

}

const Login = async (req, res) => {

    try{
        const { email, password } = req.body
        if (!email || !password ) {
            return res.status(400).json({
                err: "Please enter all the required fields"
        })
        }

        if(!JWT_SECRETE){
            return res.status(400).json({
                err: "JWT secrete is not configured"
            })
        }

        const user = await User
            .findOne({ email: email.toLowerCase() })
            .select('+password')

        if (!user) {
            return res.status(400).json({
                error: 'invalid email or password'
            })
        }

        const match = await bcrypt.compare(password, user.password)

        if (!match) {
            return res.status(400).json({
                error: 'Incorrect password',
            })
        }

        const token = jwt.sign(
            {userId: user._id},
            JWT_SECRETE,
            {expiresIn: '1h'}
        )

        return res.status(200).json({
            message: 'Login successfully!',
            token,
            user: {
                email: user.email,
                name: user.name,
                phoneNumber: user.phoneNumber,
            }
        });

    }catch (err){
        return res.status(500).json({
            err: err.message
        })
    }

}


module.exports = { Register, Login }