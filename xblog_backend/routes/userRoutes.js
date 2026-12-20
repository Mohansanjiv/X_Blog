const express = require("express");

const router = express.Router();

const {protect} = require("../middleware/authMiddleware");

const {
    getUserById,
    getMyProfile,
    updateMyProfile,
    getMyPosts
} = require("../controllers/userController");

router.get("/me", protect, getMyProfile);

router.put("/me", protect, updateMyProfile);

router.get("/me/posts", protect, getMyPosts);

router.get("/:id", protect, getUserById);

module.exports = router;
