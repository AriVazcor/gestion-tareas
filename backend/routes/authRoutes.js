const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth'); // Importamos el middleware

// Definimos las rutas usando el controlador
router.post('/register', authController.register); 
router.post('/login', authController.login); 

// Ruta protegida
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;