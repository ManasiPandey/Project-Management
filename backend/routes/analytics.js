const express = require('express');
const router = express.Router();

// Analytics endpoint
router.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Analytics data' });
});

module.exports = router;
