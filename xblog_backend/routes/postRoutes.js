const express = require("express");
const router = express.Router();

const {
    protect,
    optionalAuth
} = require("../middleware/authMiddleware");

const {
    createPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost,
    likePost
} = require("../controllers/postController");

const {
    addComment,
    getComments
} = require("../controllers/commentController");

// Public routes
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.get("/:id/comments", getComments);

// Protected routes
router.post("/", protect, createPost);
router.post("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);
router.post("/:id/like", protect, likePost);
router.post("/:id/comments", protect, addComment);
router.get("/:id", optionalAuth, getPostById);

module.exports = router;