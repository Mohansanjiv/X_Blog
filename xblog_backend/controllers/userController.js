const User = require("../models/User");
const Post = require("../models/Post");

// GET USER PROFILE BY ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const postCount = await Post.countDocuments({
            author: user._id
        });

        return res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            postCount
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// GET OWN PROFILE
exports.getMyProfile = async (req, res) => {
    try {
        const postCount = await Post.countDocuments({
            author: req.user._id
        });

        return res.status(200).json({
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            avatar: req.user.avatar,
            postCount
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE OWN PROFILE
exports.updateMyProfile = async (req, res) => {
    try {
        const allowedFields = ["name", "avatar"];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                req.user[field] = req.body[field];
            }
        });

        await req.user.save();

        return res.status(200).json({
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            avatar: req.user.avatar
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// GET MY POSTS
exports.getMyPosts = async (req, res) => {
    try {
        const posts = await Post.find({
            author: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json(posts);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};