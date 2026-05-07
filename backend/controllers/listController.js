const List = require('../models/List');
const Task = require('../models/Task'); // Lo importamos para borrar las tareas si se borra la lista

// Crear una lista 
exports.createList = async (req, res) => {
    try {
        const { name } = req.body;
        
        const newList = new List({
            name,
            userId: req.user.userId // Lo sacamos del token, no del body, por seguridad
        });
        
        await newList.save();
        res.status(201).json(newList);
    } catch (error) {
        res.status(500).json({ message: 'Error creando lista', error: error.message });
    }
};

// Obtener todas las listas del usuario autenticado 
exports.getLists = async (req, res) => {
    try {
        // Buscamos solo las que coincidan con su ID
        const lists = await List.find({ userId: req.user.userId });
        res.status(200).json(lists);
    } catch (error) {
        res.status(500).json({ message: 'Error obteniendo listas', error: error.message });
    }
};

// Renombrar una lista 
exports.updateList = async (req, res) => {
    try {
        const { name } = req.body; 
        
        // Buscamos por el ID de la lista (req.params.id) Y que pertenezca al usuario
        const list = await List.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.userId },
            { name },
            { new: true, runValidators: true } // new devuelve la lista actualizada, runValidators respeta el min/max del modelo
        );
        
        if (!list) return res.status(404).json({ message: 'Lista no encontrada o no tienes permiso' });
        
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ message: 'Error actualizando lista', error: error.message });
    }
};

// Borrar una lista 
exports.deleteList = async (req, res) => {
    try {
        const list = await List.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
        
        if (!list) return res.status(404).json({ message: 'Lista no encontrada o no tienes permiso' });
        
        // Borramos también todas las tareas que pertenecían a esa lista
        await Task.deleteMany({ listId: req.params.id });

        res.status(200).json({ message: 'Lista y tareas asociadas eliminadas' });
    } catch (error) {
         res.status(500).json({ message: 'Error eliminando lista', error: error.message });
    }
};