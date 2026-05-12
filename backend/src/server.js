const express = require("express");
const connectDB = require("../src/config/database.js");
const cors = require("cors");
const app = express();
require('dotenv').config();
const cookieParser = require('cookie-parser')
const port = process.env.PORT;

app.use(cookieParser());
app.use(express.json());
app.use(cors());


const authRoutes = require("../src/routes/authRoutes.js");
const AddJobRoutes = require("../src/routes/addJob.js");
const jobListRoutes = require("../src/routes/getJob.js");


app.use("/api/auth", authRoutes);
app.use("/api/auth", AddJobRoutes);
app.use("/api/auth", jobListRoutes);



connectDB()
    .then(
        () => {
            console.log("Database connection established !!"),

                app.listen(port, () => {
                    console.log(`Server is up and running on port ${port}`);
                })
        })
    .catch((error) => {
        console.error("Database canot be connected!! " + error);
    })

