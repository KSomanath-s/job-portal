const mongoose = require('mongoose');

const jobSchem = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    salary: {
        type: String,
        required: true,
    },
    jobType: {
        type: String,
        enum: ['Full-time', "Part-time", "Intership", "Remote"],
        default: "Full-time",
        required: true,
    },
    skills: {
        type: [String]
    },
    description: {
        type: String,
        required: true,
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
}, {
    timestamp: true
})

const Job = mongoose.model("Job", jobSchem);
module.exports = Job;
