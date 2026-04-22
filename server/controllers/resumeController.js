const Resume = require("../models/Resume");
const User = require("../models/User");
const { extractText } = require("../services/resumeService");
const { analyzeResume, matchResumeToJob } = require("../services/aiService");

// ── POST /api/resume/upload ───────────────────────────────────────────────────
const uploadAndAnalyze = async (req, res) => {
    try {
        // 1. Validate file was uploaded
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Please upload a PDF or DOCX file." });
        }

        const { mode = "standard", jobDescription = "" } = req.body;

        // 2. Extract text from the file buffer
        const rawText = await extractText(req.file.buffer, req.file.mimetype);

        // 3. Run Claude AI analysis
        const aiResult = await analyzeResume(rawText, mode, jobDescription);

        // 4. Save to MongoDB
        const resume = await Resume.create({
            userId: req.user._id,
            originalFileName: req.file.originalname,
            fileSize: req.file.size,
            mimeType: req.file.mimetype,
            rawText,
            analysisMode: mode,
            atsScore: aiResult.atsScore,
            analysis: {
                summary: aiResult.summary,
                industry: aiResult.industry,
                strengths: aiResult.strengths || [],
                weaknesses: aiResult.weaknesses || [],
                suggestions: aiResult.suggestions || [],
                keywordsPresent: aiResult.keywordsPresent || [],
                keywordsMissing: aiResult.keywordsMissing || [],
                scoreBreakdown: aiResult.scoreBreakdown || {},
                roastFeedback: aiResult.roastFeedback || null,
            },
            jobDescription: jobDescription || null,
            jobMatchScore: aiResult.jobMatchScore || null,
            jobMatchDetails: aiResult.jobMatchDetails || null,
        });

        // 5. Increment user's total analyses count
        await User.findByIdAndUpdate(req.user._id, { $inc: { totalAnalyses: 1 } });

        res.status(201).json({
            success: true,
            message: "Resume analyzed successfully!",
            resume,
        });
    } catch (err) {
        console.error("Upload error:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
};

// ── POST /api/resume/:id/match ────────────────────────────────────────────────
const matchJob = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
        if (!resume) return res.status(404).json({ success: false, message: "Resume not found." });

        const { jobDescription } = req.body;
        if (!jobDescription?.trim()) {
            return res.status(400).json({ success: false, message: "Job description is required." });
        }

        const matchResult = await matchResumeToJob(resume.rawText, jobDescription);

        // Save match results back to the resume doc
        resume.jobDescription = jobDescription;
        resume.jobMatchScore = matchResult.jobMatchScore;
        resume.jobMatchDetails = matchResult.jobMatchDetails;
        await resume.save();

        res.json({ success: true, ...matchResult });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ── GET /api/resume/history ───────────────────────────────────────────────────
const getHistory = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user._id })
            .select("-rawText")           // don't send full text in list view
            .sort({ createdAt: -1 })
            .limit(20);

        res.json({ success: true, count: resumes.length, resumes });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ── GET /api/resume/:id ───────────────────────────────────────────────────────
const getOne = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
        if (!resume) return res.status(404).json({ success: false, message: "Resume not found." });
        res.json({ success: true, resume });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// ── DELETE /api/resume/:id ────────────────────────────────────────────────────
const deleteOne = async (req, res) => {
    try {
        const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!resume) return res.status(404).json({ success: false, message: "Resume not found." });
        await User.findByIdAndUpdate(req.user._id, { $inc: { totalAnalyses: -1 } });
        res.json({ success: true, message: "Resume deleted." });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = { uploadAndAnalyze, matchJob, getHistory, getOne, deleteOne };