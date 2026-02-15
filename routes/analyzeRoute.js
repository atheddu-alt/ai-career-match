const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");


const fs = require("fs");

const { buildPrompt } = require("../utils/prompt");
const { analyzeResume } = require("../services/openaiService");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("resume"), async (req, res) => {
    try {
        const fileBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(fileBuffer);

        const resumeText = pdfData.text;
        const jobDescription = req.body.jobDescription;

        const prompt = buildPrompt(resumeText, jobDescription);

        const result = await analyzeResume(prompt);

        // Clean markdown if AI still sends it
        const cleaned = result
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const jsonResult = JSON.parse(cleaned);

        res.json(jsonResult);


        res.json({ analysis: result });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
