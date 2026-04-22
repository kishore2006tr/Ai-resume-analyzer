const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");
const {
    uploadAndAnalyze,
    matchJob,
    getHistory,
    getOne,
    deleteOne,
} = require("../controllers/resumeController");

// All resume routes require authentication
router.use(protect);

router.post("/upload", upload.single("resume"), uploadAndAnalyze);
router.post("/:id/match", matchJob);
router.get("/history", getHistory);
router.get("/:id", getOne);
router.delete("/:id", deleteOne);

module.exports = router;