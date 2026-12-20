const Comment = require("../models/Comment");
const Post = require("../models/Post");

// ADD COMMENT
exports.addComment = async (req, res) => {
    try {
        const { text } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comment = await Comment.create({
            text,
            post: post._id,
            author: req.user._id
        });

        post.comments.push(comment._id);

        await post.save();

        return res.status(201).json(comment);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL COMMENTS OF A POST
exports.getComments = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comments = await Comment.find({
            post: req.params.id
        })
            .populate("author", "name avatar")
            .sort({ createdAt: -1 });

        return res.status(200).json(comments);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// DELETE OWN COMMENT
exports.deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (comment.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        await Post.findByIdAndUpdate(comment.post, {
            $pull: {
                comments: comment._id
            }
        });

        await comment.deleteOne();

        return res.status(200).json({
            message: "Comment deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};