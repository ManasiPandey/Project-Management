const express = require('express');
const router = express.Router();

// Get all Nagar Nigams
router.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'List of Nagar Nigams' });
});

module.exports = router;
