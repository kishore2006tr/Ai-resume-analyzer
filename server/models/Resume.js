const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        // ── File info ─────────────────────────────────────────────────────────────
        originalFileName: { type: String, required: true },
        fileSize: { type: Number },              // bytes
        mimeType: { type: String },

        // ── Extracted content ─────────────────────────────────────────────────────
        rawText: { type: String, required: true },        // full plain text from PDF

        // ── AI Analysis ───────────────────────────────────────────────────────────
        analysisMode: {
            type: String,
            enum: ["standard", "roast", "match", "quick"],
            default: "standard",
        },

        atsScore: { type: Number, min: 0, max: 100 },

        analysis: {
            summary: { type: String },
            industry: { type: String },

            strengths: [
                {
                    title: String,
                    description: String,
                },
            ],

            weaknesses: [
                {
                    title: String,
                    description: String,
                    severity: { type: String, enum: ["high", "medium", "low"] },
                },
            ],

            suggestions: [
                {
                    title: String,
                    description: String,
                    priority: { type: String, enum: ["high", "med", "low"] },
                },
            ],

            keywordsPresent: [String],
            keywordsMissing: [String],

            scoreBreakdown: {
                format: Number,
                keywords: Number,
                impact: Number,
                completeness: Number,
            },

            roastFeedback: { type: String },   // only for roast mode
        },

        // ── Job Match (optional) ──────────────────────────────────────────────────
        jobDescription: { type: String },
        jobMatchScore: { type: Number, min: 0, max: 100 },
        jobMatchDetails: { type: mongoose.Schema.Types.Mixed },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);