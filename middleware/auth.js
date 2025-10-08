const jwt = require("jsonwebtoken");
const User = require("../models/User");

const jwtAuthUserVerify = async (req, res, next) => {
    try {
        const token = req.header("Authorization").split(" ")[1];
        if(!token) return res.status(401).send({status: false, error: "token not found, please authenticate." })
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findOne({ _id: decoded.userId })
        req.user = user;
        next();
    } catch (error) {
        res.status(401).send({status: false, error: "token not found,Please authenticate." })
    }
};

module.exports = jwtAuthUserVerify;