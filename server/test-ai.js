require('dotenv').config();
const { analyzeResume } = require('./services/aiService');

const runTest = async () => {
    try {
        console.log("Testing Groq connection...");
        const result = await analyzeResume("This is a simple test resume for software engineer with Node.js and React.");
        console.log("SUCCESS! Result:", JSON.stringify(result, null, 2));
    } catch (err) {
        console.error("FAIL:", err.message);
    }
};

runTest();
