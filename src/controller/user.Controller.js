
import User from "../model/user.Model.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        if (users.length === 0) {
            return res.status(200).json({
                message: "no user yet",
                users: []
            });
        }

        return res.status(200).json({
            message: "users get",
            users
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({ message: "found", user });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({ message: "user deleted" });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { newRole } = req.body;

        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }

        if (!newRole) {
            return res.status(400).json({ message: "please provide a new role" });
        }

        const user = await User.findByIdAndUpdate(
            id,
            {
                role: newRole
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({
            message: "updated successfully",
            user
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};
