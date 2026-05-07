const Task = require('../models/Task');

// Obtener tareas con recordatorio vencido y no enviado
exports.getPendingReminders = async (req, res) => {
    try {
        const now = new Date();
        
        const pendingTasks = await Task.find({
            userId: req.user.userId,
            reminderAt: { $lte: now, $ne: null }, // Que la fecha sea menor o igual a AHORA y no sea nula
            reminderSent: false, // Que no se haya avisado ya
            completed: false // Que la tarea no esté completada
        });
        
        res.status(200).json(pendingTasks);
    } catch (error) {
        res.status(500).json({ message: 'Error obteniendo recordatorios', error: error.message });
    }
};

// Marcar un recordatorio como enviado
exports.markSent = async (req, res) => {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.taskId, userId: req.user.userId },
            { reminderSent: true },
            { new: true }
        );
        
        if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });
        
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error marcando recordatorio', error: error.message });
    }
};