const express = require('express');
const router = express.Router();

// Login endpoint
router.post('/login', (req, res) => {
  // This is a placeholder - implement proper authentication later
  res.status(200).json({ 
    status: 'ok', 
    message: 'Login successful',
    token: 'dummy-jwt-token'
  });
});

module.exports = router;
