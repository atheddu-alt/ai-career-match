const express = require("express");
const router = express.Router();
const { testAI } = require("../services/openaiService");

router.get("/test-ai", async (req, res) => {
  try {
    const result = await testAI();
    res.json({ message: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
