require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const cors = require('cors');
const axios = require('axios'); // Import axios

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = process.env.ABUSEIPDB_API_KEY; // Keep this secret

// POST route to scan IP
app.post('/scan', async (req, res) => {
  const ip = req.body.ip;
  console.log('Received IP:', ip);

  try {
    // Send request to AbuseIPDB
    const response = await axios.get('https://api.abuseipdb.com/api/v2/check', {
      params: {
        ipAddress: ip,
        maxAgeInDays: 90
      },
      headers: {
        Key: API_KEY,
        Accept: 'application/json'
      }
    });

    // Forward relevant data back to frontend
    res.json({
      ip: response.data.data.ipAddress,
      isPublic: response.data.data.isPublic,
      country: response.data.data.countryCode,
      domain: response.data.data.domain,
      usageType: response.data.data.usageType,
      isp: response.data.data.isp,
      abuseConfidenceScore: response.data.data.abuseConfidenceScore,
      lastReportedAt: response.data.data.lastReportedAt
    });

  } catch (error) {
    console.error('Error contacting AbuseIPDB:', error.message);
    res.status(500).json({ error: 'Failed to fetch IP data' });
  }
});

app.listen(3000, () => {
  console.log('✅ Server is running on http://localhost:3000');
});
