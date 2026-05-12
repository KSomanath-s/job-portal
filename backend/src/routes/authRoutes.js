const express = require('express');
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const router = express.Router();
const { validateRegister } = require('../utlis/userValidation.js')
const { validateLogin } = require("../utlis/userValidation.js");
const jwt = require("jsonwebtoken");

// REGISTER API
router.post('/register', async (req, res) => {

    try {

        //1. Check empty fields
        const error = validateRegister(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error
            })
        }

        const { name, email, password, role } = req.body;

        //2. check user all ready exist

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists with this email",
            })
        }

        //3 Password Hashing

        const hashedPassword = await bcrypt.hash(password, 10);

        //4 save user in database

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
        })

        //5 Send response
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Register failed',
            error: error.message
        })
    }

});

// Login API

router.post('/login', async (req, res) => {

    try {
        //1 Validation Check
        const error = validateLogin(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                error: error.message
            })
        }
        // 2 Find user by email

        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User does not exist'
            })
        }

        //3 Compare Password
        const isPasswordMatch = await bcrypt.compare(password, existingUser.password);

        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            })
        }

        // 4 Create JWT token
        const token = jwt.sign(
            {
                userId: existingUser._id,
                role: existingUser.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        )

        // Set cookie with security options
        res.cookie("token", token, {
            httpOnly: true,  // Prevents XSS attacks
            secure: process.env.NODE_ENV === 'production', // HTTPS only in production
            sameSite: 'strict', // CSRF protection
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
        });

        if (!token) {
            return res.status(400).json({
                success: false,
                message: 'Token is valid'
            })
        }
        // 5 Send Response

        res.status(200).json({
            success: true,
            message: 'Login Successfully',
            token: token,
            data: {
                id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email,
                role: existingUser.role,
            }
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Login failed",
            error: error.message
        })
    }

})

module.exports = router;
