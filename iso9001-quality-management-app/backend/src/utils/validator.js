module.exports = {
    validateQualityRecord: (data) => {
        const errors = {};
        
        if (!data.title || typeof data.title !== 'string') {
            errors.title = 'Title is required and must be a string.';
        }
        
        if (!data.description || typeof data.description !== 'string') {
            errors.description = 'Description is required and must be a string.';
        }
        
        if (!data.status || !['pending', 'approved', 'rejected'].includes(data.status)) {
            errors.status = 'Status is required and must be one of: pending, approved, rejected.';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};