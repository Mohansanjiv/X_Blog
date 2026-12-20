const Post = require("../models/Post");
const Comment = require("../models/Comment");

// CREATE POST
exports.createPost = async (req, res) => {
    try {
        const { title, content, tags, image } = req.body;

        const post = await Post.create({
            title,
            content,
            tags,
            image,
            author: req.user._id
        });

        return res.status(201).json(post);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL POSTS
exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .sort({ createdAt: -1 });

        return res.status(200).json(posts);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// GET POST BY ID
exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "name email avatar");

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        return res.status(200).json(post);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE POST
exports.updatePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        const allowedFields = ["title", "content", "tags", "image"];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                post[field] = req.body[field];
            }
        });

        await post.save();

        return res.status(200).json(post);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// DELETE POST
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        await Comment.deleteMany({ post: post._id });

        await post.deleteOne();

        return res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// LIKE / UNLIKE POST
exports.likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const userId = req.user._id.toString();

        const alreadyLiked = post.likes.some(
            id => id.toString() === userId
        );

        if (alreadyLiked) {
            post.likes.pull(req.user._id);
        } else {
            post.likes.push(req.user._id);
        }

        await post.save();

        return res.status(200).json({
            message: alreadyLiked ? "Post unliked" : "Post liked",
            totalLikes: post.likes.length
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};