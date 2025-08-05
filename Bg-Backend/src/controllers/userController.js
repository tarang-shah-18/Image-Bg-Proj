import user from "../src/models/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existingUser = await user.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new user({
            username,
            email,
            password: hashedPassword
        })

        await newUser.save();

        newUser.password = undefined; // Remove password from response

        const token = jwt.sign({ id: newUser._id, email: newUser.email}, process.env.JWT_SECRET, { expiresIn: "7d" });

        newUser.password = undefined; // Remove password from response

        res.cookie("token", token, {
            httpOnly: false,
            secure: false,
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(201).json({ success: true, message: "User registered successfully", user: newUser, token });
    
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error" });
}
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existingUser = await user.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ success: false, message: "User does not exist" });
        }
        
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }

        existingUser.password = undefined; // Remove password from response 

        const token = jwt.sign({ id: existingUser._id, email: existingUser.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

        existingUser.password = undefined; // Remove password from response
        
        res.cookie("token", token, {
            httpOnly: false,
            secure: false,
            sameSite: 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(200).json({ success: true, message: "User logged in successfully", user: existingUser, token });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error" });
        
    }
}
export { register, login };