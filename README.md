# AI Career Match Analyzer

A Generative AI-powered backend application that analyzes resumes against job descriptions and provides:

- Match percentage
- Key strengths
- Missing skills
- Improvement suggestions

## Tech Stack

- Node.js
- Express
- OpenAI API
- PDF parsing
- Multer (file upload)

## Features

- Upload resume (PDF)
- Compare with job description
- AI-based skill gap analysis
- Returns structured JSON

## How to Run

1. Clone repository
2. Install dependencies
   npm install

3. Create .env file
   OPENAI_API_KEY=your_key

4. Run server
   node server.js

## API Endpoint

POST /api/analyze

Form-data:
- resume: PDF file
- jobDescription: text
