const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateJwtToken } = require("../utils/generateJwtToken");
const {successResponse, errorResponse } = require("../utils/responceHandler");

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return errorResponse(res, 400, "User already exists");
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });
        return successResponse(res, 201, "User registered successfully", { userId: user._id });
    } catch (error) {
        console.log(error);
        return errorResponse(res, 500, "Something went wrong, Failed to register user", error);
    }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
    const { password: pw, __v, ...userData } = user.toObject();
    const token = generateJwtToken(user._id);
    return successResponse(res, 201, "User logged in successfully", { user: userData, token });
    } catch (error) {
        console.log(error);
        return errorResponse(res, 500, "Something went wrong, Failed to logged in user", error);
    }
};