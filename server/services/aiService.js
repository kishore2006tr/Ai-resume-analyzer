const Groq = require("groq-sdk");

/**
 * AI Service using Groq (Llama 3)
 */

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

/**
 * Builds the system prompt for resume analysis
 */
const buildAnalysisPrompt = (resumeText, mode, jobDescription) => {
    return `
    You are an expert ATS (Applicant Tracking System) and career coach.
    Analyze the following resume text and provide a detailed feedback in JSON format.
    
    RESUME TEXT:
    ${resumeText}
    
    ANALYSIS MODE: ${mode}
    ${jobDescription ? `TARGET JOB DESCRIPTION:\n${jobDescription}` : ""}
    
    The response MUST be a valid JSON with the following structure:
    {
        "atsScore": (number 0-100),
        "summary": "Professional summary",
        "industry": "Primary industry",
        "strengths": [
            { "title": "Strength", "description": "Details" }
        ],
        "weaknesses": [
            { "title": "Weakness", "description": "Details", "severity": "high"|"medium"|"low" }
        ],
        "suggestions": [
            { "title": "Tip", "description": "Details", "priority": "high"|"med"|"low" }
        ],
        "keywordsPresent": ["k1", "k2"],
        "keywordsMissing": ["k3", "k4"],
        "scoreBreakdown": {
            "format": (0-25),
            "keywords": (0-25),
            "impact": (0-25),
            "completeness": (0-25)
        }
    }
    
    IMPORTANT: Ensure the JSON is valid and matches this structure exactly. Do not return any other text outside the JSON block.
    `;
};

/**
 * Analyzes a resume using Groq
 */
const analyzeResume = async (resumeText, mode = "standard", jobDescription = "") => {
    try {
        if (!process.env.GROQ_API_KEY) {
            throw new Error("GROQ_API_KEY is missing in .env file");
        }

        const prompt = buildAnalysisPrompt(resumeText, mode, jobDescription);
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" },
        });

        let text = chatCompletion.choices[0]?.message?.content || "";
        
        // Strip markdown code blocks if present
        if (text.includes("```")) {
            text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        }
        
        return JSON.parse(text);
    } catch (err) {
        console.error("Groq Analysis Error:", err.message);
        throw new Error("AI Analysis failed: " + err.message);
    }
};

/**
 * Matches a resume to a job description
 */
const matchResumeToJob = async (resumeText, jobDescription) => {
    try {
        const prompt = `
        Compare the following resume with the job description.
        Resume: ${resumeText}
        Job Description: ${jobDescription}
        
        Provide a JSON response:
        {
            "jobMatchScore": (0-100),
            "jobMatchDetails": {
                "matchingSkills": ["skill1", "skill2"],
                "missingSkills": ["skill3"],
                "recommendation": "Short advice"
            }
        }
        `;
        
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" },
        });

        let text = chatCompletion.choices[0]?.message?.content || "";
        
        if (text.includes("```")) {
            text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        }
        
        return JSON.parse(text);
    } catch (err) {
        console.error("Groq Match Error:", err.message);
        throw new Error("AI Job Match failed: " + err.message);
    }
};

module.exports = { analyzeResume, matchResumeToJob };