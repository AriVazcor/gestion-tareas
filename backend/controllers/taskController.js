const Task = require('../models/Task');
const List = require('../models/List');

// Crear una tarea
exports.createTask = async (req, res) => {
    try {
        const { listId, text, priority, reminderAt, createdFrom } = req.body;

        // 1. Verificamos que la lista existe y pertenece al usuario
        const list = await List.findOne({ _id: listId, userId: req.user.userId });
        if (!list) return res.status(404).json({ message: 'Lista no encontrada o no pertenece al usuario' });

        // 2. Creamos la tarea
        const newTask = new Task({
            listId,
            userId: req.user.userId,
            text,
            priority,
            reminderAt,
            createdFrom: createdFrom || 'web-react'
        });

        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Error creando tarea', error: error.message });
    }
};

// Obtener tareas (con filtros de listId y status)
exports.getTasks = async (req, res) => {
    try {
        const { listId, status } = req.query; // Extraemos los parámetros de la URL (?listId=...&status=...)

        if (!listId) return res.status(400).json({ message: 'El listId es obligatorio' });

        // Construimos el filtro base (que sea de esa lista y de este usuario)
        let filter = { listId, userId: req.user.userId };

        // Añadimos el filtro de estado si el frontend lo pide
        if (status === 'pending') filter.completed = false;
        if (status === 'completed') filter.completed = true;

        const tasks = await Task.find(filter);
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error obteniendo tareas', error: error.message });
    }
};

// Actualizar una tarea
exports.updateTask = async (req, res) => {
    try {
        const { text, priority, reminderAt, completed } = req.body;

        // Creamos un objeto solo con los campos permitidos por las instrucciones.
        const updates = {};
        if (text !== undefined) updates.text = text;
        if (priority !== undefined) updates.priority = priority;
        if (reminderAt !== undefined) updates.reminderAt = reminderAt;
        if (completed !== undefined) updates.completed = completed;

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });
        
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error actualizando tarea', error: error.message });
    }
};

// Borrar una tarea
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
        if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });
        
        res.status(200).json({ message: 'Tarea eliminada' });
    } catch (error) {
        res.status(500).json({ message: 'Error borrando tarea', error: error.message });
    }
};