
import User from "../model/user.Model.js";
import bcrypt from "bcrypt";

export const createUser = async (req, res) => {
    try {
        const { name, email, password, confirmpassword } = req.body;

        if (!name || !email || !password || !confirmpassword) {
            return res.status(400).json({
                message: "please all fields is required"
            });
        }

        if (name.length < 4) {
            return res.status(400).json({
                message: "please enter a valid name"
            });
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "please enter a valid email"
            });
        }

        const isExist = await User.findOne({ email });

        if (isExist) {
            return res.status(400).json({
                message: "email is already exist"
            });
        }

        const PasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/;

        if (!PasswordRegex.test(password)) {
            return res.status(400).json({
                message: "please enter a valid password"
            });
        }

        if (password !== confirmpassword) {
            return res.status(400).json({
                message: "password is not match"
            });
        }

        const hashed_password = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            hashed_password,
            role: "user"
        });

        if (!user) {
            return res.status(400).json({
                message: "something went wrong"
            });
        }

        return res.status(201).json({
            message: "the user created successfully"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};
