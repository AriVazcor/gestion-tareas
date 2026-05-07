const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Carga las variables del archivo .env

// Inicializamos la aplicación de Express
const app = express();

// Configuramos los "middlewares" (intermediarios)
app.use(cors()); // Permite que el frontend se comunique con este backend sin bloqueos de seguridad
app.use(express.json()); // Permite al servidor entender los datos que le lleguen en formato JSON

// --- RUTAS ---
// Importamos las rutas de autenticación
const authRoutes = require('./routes/authRoutes');
const listRoutes = require('./routes/listRoutes');
const taskRoutes = require('./routes/taskRoutes');
const reminderRoutes = require('./routes/reminderRoutes');

// Le decimos a Express que cualquier petición que empiece por /auth, use esas rutas
app.use('/auth', authRoutes); 
app.use('/lists', listRoutes);
app.use('/tasks', taskRoutes);
app.use('/reminders', reminderRoutes);

// Conexión a la base de datos MongoDB usando Mongoose
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('¡Conectado a MongoDB con éxito!'))
    .catch((error) => console.error('Error conectando a MongoDB:', error));

// Iniciamos el servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});