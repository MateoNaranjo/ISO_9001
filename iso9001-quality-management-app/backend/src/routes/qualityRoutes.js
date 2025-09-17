const express = require('express');
const router = express.Router();
const qualityController = require('../controllers/qualityController');

// Route to get quality data
router.get('/quality', qualityController.getQualityData);

// Route to create a new quality record
router.post('/quality', qualityController.createQualityRecord);

// Route to update an existing quality record
router.put('/quality/:id', qualityController.updateQualityRecord);

// Route to delete a quality record
router.delete('/quality/:id', qualityController.deleteQualityRecord);

module.exports = router;