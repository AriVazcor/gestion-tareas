const mongoose = require('mongoose');

const listSchema = new mongoose.Schema({
    name: { type: String, required: true, minlength: 2, maxlength: 30 },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { 
    timestamps: { createdAt: true, updatedAt: false }
});

module.exports = mongoose.model('List', listSchema);