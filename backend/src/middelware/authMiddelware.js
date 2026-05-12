const jwt = require('jsonwebtoken');
const User = require('../models/user');


const authMiddelware = async(req, res, next) => {

    try {
        const { token } = req.cookies;

        if (!token) {
            throw new Error("Token is not valid !!!");
        }

        const decodeData = await jwt.verify(token, process.env.JWT_SECRET);
        // const { _id } = decodeData;
        // console.log(decodeData);
        
        const user = await User.findById(decodeData.userId );

        if (!user) {
            throw new Error("User not valid")
        };

        req.user = user;
        next();


    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'token is missing',
            error: error.message
        })
    }


};

module.exports = authMiddelware;