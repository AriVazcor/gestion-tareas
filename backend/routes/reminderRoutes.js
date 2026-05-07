const express = require('express');
const router = express.Router();
const reminderController = require('../controllers/reminderController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.get('/pending', reminderController.getPendingReminders);
router.post('/:taskId/mark-sent', reminderController.markSent);

module.exports = router;