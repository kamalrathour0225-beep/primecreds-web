const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions.json');

// Middleware
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:8080'], // Allow Angular CLI and other local dev servers
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

// Helper function to read submissions from local JSON file
async function readSubmissions() {
  try {
    const data = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error('Error reading submissions file:', error);
    throw error;
  }
}

// Helper function to write submissions to local JSON file
async function writeSubmissions(submissions) {
  try {
    await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to submissions file:', error);
    throw error;
  }
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API endpoint to retrieve all submissions (Admin view / Testing)
app.get('/api/submissions', async (req, res) => {
  try {
    const submissions = await readSubmissions();
    res.json({ success: true, count: submissions.length, data: submissions });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to retrieve submissions.' });
  }
});

// API endpoint to submit contact form
app.post('/api/contact', async (req, res) => {
  const { fullName, practiceName, email, phone, serviceNeeded, message } = req.body;

  // Simple validation
  if (!fullName || !email || !serviceNeeded || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please fill in all required fields (Full Name, Email, Service Needed, and Message).'
    });
  }

  // Basic email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid email address.'
    });
  }

  const newSubmission = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    fullName,
    practiceName: practiceName || 'Not Specified',
    email,
    phone: phone || 'Not Provided',
    serviceNeeded,
    message,
    submittedAt: new Date().toISOString()
  };

  try {
    const submissions = await readSubmissions();
    submissions.push(newSubmission);
    await writeSubmissions(submissions);

    console.log(`[Success] New contact form submission received from ${fullName} (${practiceName})`);
    
    res.status(201).json({
      success: true,
      message: 'Thank you for contacting PrimeCreds. We have received your request and will get back to you shortly.',
      submissionId: newSubmission.id
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'An error occurred while saving your submission. Please try again later.'
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`PrimeCreds Backend Server running on port ${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  - Health Check: GET http://localhost:${PORT}/api/health`);
  console.log(`  - Submissions:  GET http://localhost:${PORT}/api/submissions`);
  console.log(`  - Contact Submit: POST http://localhost:${PORT}/api/contact`);
  console.log(`==================================================`);
});
