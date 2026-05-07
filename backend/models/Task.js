const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    listId: { type: mongoose.Schema.Types.ObjectId, ref: 'List', required: true }, 
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
    text: { type: String, required: true, minlength: 3, maxlength: 120 }, 
    completed: { type: Boolean, default: false }, 
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }, 
    reminderAt: { type: Date, default: null }, 
    reminderSent: { type: Boolean, default: false }, 
    createdFrom: { type: String, required: true, default: 'web-react', match: /^web-react$/ }
}, { 
    // Aquí activamos tanto createdAt como updatedAt
    timestamps: true 
});

module.exports = mongoose.model('Task', taskSchema);