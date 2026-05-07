const express = require('express');
const router = express.Router();
const listController = require('../controllers/listController');
const authMiddleware = require('../middleware/auth');

// Le decimos al router que use el middleware para TODAS las rutas de abajo
router.use(authMiddleware);

// Rutas de Listas
router.post('/', listController.createList); // POST /lists
router.get('/', listController.getLists); // GET /lists
router.patch('/:id', listController.updateList); // PATCH /lists/:id
router.delete('/:id', listController.deleteList); // DELETE /lists/:id

module.exports = router;