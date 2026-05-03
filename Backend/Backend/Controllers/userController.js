import User from "../Models/userModel.js";

export const addUser = async (req, res, next) => {
    const { username, email, password } = req.body;
    let user;
    try {
        user = new User({
            username,
            email,
            password
        });
        await user.save();
    } catch (err) {
        console.log(err);
    }

    if (!user) {
        return res.status(500).json({ message: "Unable to Add" });
    } else {
        return res.status(201).json({ user });
    }
}

export const getUsers = async (req, res, next) => {
    let users;
    try {
        users = await User.find();
    } catch (err) {
        console.log(err);
    }

    if (!users) {
        return res.status(404).json({ message: "No Users Found" });
    } else {
        return res.status(200).json({ users });
    }
}

export const getById = async (req, res, next) => {
    const id = req.params.id;
    let user;
    try {
        user = await User.findById(id);
    } catch (err) {
        console.log(err);
    }

    if (!user) {
        return res.status(404).json({ message: "No User Found" });
    } else {
        return res.status(200).json({ user });
    }
}

export const updateUser = async (req, res, next) => {
    const id = req.params.id;
    const { username, email, password } = req.body;
    let user;
    try {
        user = await User.findByIdAndUpdate(id, {
            username,
            email,
            password
        }, { new: true });
    } catch (err) {
        console.log(err);
    }

    if (!user) {
        return res.status(404).json({ message: "Unable to Update By this ID" });
    } else {
        return res.status(200).json({ user });
    }
}

export const deleteUser = async (req, res, next) => {
    const id = req.params.id;
    let user;  
    try {
        user = await User.findByIdAndRemove(id);
    } catch (err) {
        console.log(err);
    }

    if (!user) {
        return res.status(404).json({ message: "Unable to Delete By this ID" });
    } else {
        return res.status(200).json({ message: "User Successfully Deleted" });
    }
}