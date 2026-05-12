const express = require('express');
const router = express.Router();
const Job = require("../models/job");
const authMiddelware = require("../middelware/authMiddelware");


// GET JOB API

router.get("/job-list", authMiddelware, async (req, res) => {

    try {
        const jobs = await Job.find();

        res.status(200).json({
            success: true,
            message: 'Successfully Fetched data',
            data: jobs,
            count: jobs.length,
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'No Item available',
            error: error.message
        })
    }

})

module.exports = router;