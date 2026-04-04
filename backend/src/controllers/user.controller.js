import e from "express";
import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        // baisc validation
        if (!username || !password || !email) {
            return res.status(400).json({ message: "All fields are required" });
        } 

        // check if the user already exists
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(400).json({ message: "User already exists" });
        }
        
        // create the user
        const user = new User.create({
            username,
            password,
            email : email.toLowerCase(),
            loggedIn: false
        });

        res.status(201).json({ message: "User registered successfully", 
            user:{ id: user._id, username: user.username, email: user.email } 
        });
    } catch (error) { 
        res.status(500).json({ message: " Internal Server error", error: error.message });
}

};

export{
    registerUser
};