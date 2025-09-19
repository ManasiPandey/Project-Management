const express = require('express');
const router = express.Router();

// Spatial data endpoint
router.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Spatial data endpoints' });
});

module.exports = router;
