const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Build the prompt based on analysis mode ───────────────────────────────────
const buildPrompt = (resumeText, mode, jobDescription = "") => {
    const baseInstruction = `
You are an expert resume coach and ATS (Applicant Tracking System) specialist.
Analyze the following resume and return ONLY a valid JSON object — no markdown, no backticks, no explanation.

Resume:
"""
${resumeText}
"""
`;

    const jsonShape = `
Return this exact JSON structure:
{
  "atsScore": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "criticalAreas": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
  "improvements": ["<actionable improvement 1>", "<actionable improvement 2>"],
  "foundKeywords": ["<keyword>"],
  "missingKeywords": ["<keyword>"],
  "formatting": [
    { "aspect": "Length", "status": "Good", "detail": "<explanation>" },
    { "aspect": "Font", "status": "Warning", "detail": "<explanation>" },
    { "aspect": "Sections", "status": "Good", "detail": "<explanation>" },
    { "aspect": "File Type", "status": "Good", "detail": "<explanation>" }
  ]
}
`;

    if (mode === "roast") {
        return `${baseInstruction}
Give a brutally honest, slightly humorous but genuinely useful roast of this resume.
Be direct, witty, and still actionable. Include all standard fields plus:
"roastFeedback": "<a sharp, funny 3-4 sentence roast that still points to real issues>"
${jsonShape}`;
    }

    if (mode === "quick") {
        return `${baseInstruction}
Give a QUICK scan. Only provide: atsScore, summary, top 3 weaknesses, top 3 suggestions, keywordsMissing.
${jsonShape}`;
    }

    if (mode === "match" && jobDescription) {
        return `${baseInstruction}
Also compare the resume to this job description:
"""
${jobDescription}
"""
Add to your JSON:
"jobMatchScore": <number 0-100>,
"jobMatchDetails": {
  "matchedKeywords": ["<keyword>"],
  "missingKeywords": ["<keyword>"],
  "matchSummary": "<2 sentence explanation of the match>"
}
${jsonShape}`;
    }

    // Standard mode
    return `${baseInstruction}${jsonShape}`;
};

// ── Main analysis function ────────────────────────────────────────────────────
const analyzeResume = async (resumeText, mode = "standard", jobDescription = "") => {
    const prompt = buildPrompt(resumeText, mode, jobDescription);

    const message = await client.messages.create({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 2000,
        messages: [{ role: "user", content: prompt }],
    });

    // Extract text from response
    const raw = message.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("");

    // Strip any accidental markdown fences
    const cleaned = raw.replace(/```json|```/gi, "").trim();

    // Parse and return
    const parsed = JSON.parse(cleaned);
    return parsed;
};

// ── Job match only (for existing resume) ─────────────────────────────────────
const matchResumeToJob = async (resumeText, jobDescription) => {
    const prompt = `
You are an ATS and recruitment expert. Compare this resume to the job description and return ONLY valid JSON, no markdown.

Resume:
"""
${resumeText}
"""

Job Description:
"""
${jobDescription}
"""

Return:
{
  "jobMatchScore": <number 0-100>,
  "jobMatchDetails": {
    "matchedKeywords": ["<keyword>"],
    "missingKeywords": ["<keyword>"],
    "matchSummary": "<2-3 sentence explanation>"
  }
}
`;

    const message = await client.messages.create({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 800,
        messages: [{ role: "user", content: prompt }],
    });

    const raw = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const cleaned = raw.replace(/```json|```/gi, "").trim();
    return JSON.parse(cleaned);
};

module.exports = { analyzeResume, matchResumeToJob };