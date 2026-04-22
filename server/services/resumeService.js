const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

/**
 * Extracts plain text from a PDF or DOCX buffer.
 * @param {Buffer} buffer  - File buffer from multer memoryStorage
 * @param {string} mimeType - MIME type of the uploaded file
 * @returns {Promise<string>} - Extracted plain text
 */
const extractText = async (buffer, mimeType) => {
    // ── PDF ───────────────────────────────────────────────────────────────────
    if (mimeType === "application/pdf") {
        const data = await pdfParse(buffer);
        const text = data.text?.trim();
        if (!text || text.length < 50) {
            throw new Error("Could not extract readable text from this PDF. It may be image-based or scanned.");
        }
        return text;
    }

    // ── DOCX ──────────────────────────────────────────────────────────────────
    if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const result = await mammoth.extractRawText({ buffer });
        const text = result.value?.trim();
        if (!text || text.length < 50) {
            throw new Error("Could not extract readable text from this DOCX file.");
        }
        return text;
    }

    throw new Error("Unsupported file type. Please upload a PDF or DOCX.");
};

module.exports = { extractText };