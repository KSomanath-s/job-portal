const express = require('express');
const router = express.Router();
const Job = require("../models/job");
const authMiddelware = require("../middelware/authMiddelware");
const jobErrorValidation = require("../utlis/jobErrorValidation")

// APPLY JOB 
router.post("/add-job", authMiddelware, async (req, res) => {

    try {
        if (req.user.role !== 'admin') {
            return res.status(400).json({
                success: false,
                message: 'Only admin can add job'
            })
        };

        const { title, company, location, salary, jobType, skills, description } = req.body;


        // validation
        const error = jobErrorValidation(req.body);

        // save job in database

        const job = await Job.create({
            title,
            company,
            location,
            salary,
            jobType,
            skills,
            description,
            postedBy: req.user._id,
        })

        res.status(201).json({
            success: true,
            message: 'Job Added Successfully',
            data: job
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'job not saved',
            error: error.message
        })
    }

})

module.exports = router;