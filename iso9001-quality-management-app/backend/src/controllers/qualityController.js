const Quality = require('../models/qualityModel');

// Get all quality records
exports.getQualityData = async (req, res) => {
    try {
        const qualityRecords = await Quality.findAll();
        res.status(200).json(qualityRecords);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving quality records', error });
    }
};

// Create a new quality record
exports.createQualityRecord = async (req, res) => {
    try {
        const newRecord = await Quality.create(req.body);
        res.status(201).json(newRecord);
    } catch (error) {
        res.status(400).json({ message: 'Error creating quality record', error });
    }
};

// Update an existing quality record
exports.updateQualityRecord = async (req, res) => {
    const { id } = req.params;
    try {
        const [updated] = await Quality.update(req.body, {
            where: { id: id }
        });
        if (updated) {
            const updatedRecord = await Quality.findOne({ where: { id: id } });
            res.status(200).json(updatedRecord);
        } else {
            res.status(404).json({ message: 'Quality record not found' });
        }
    } catch (error) {
        res.status(400).json({ message: 'Error updating quality record', error });
    }
};

// Delete a quality record
exports.deleteQualityRecord = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await Quality.destroy({
            where: { id: id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Quality record not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting quality record', error });
    }
};