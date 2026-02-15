function buildPrompt(resumeText, jobDescription) {
  return `
You are a senior technical recruiter.

Compare the resume with the job description.

Return ONLY valid JSON (no markdown, no explanation).

Format:
{
  "match_percentage": number,
  "key_strengths": [],
  "missing_skills": [],
  "suggestions_for_improvement": []
}

Resume:
${resumeText}

Job Description:
${jobDescription}
`;
}

module.exports = { buildPrompt };
