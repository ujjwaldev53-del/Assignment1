const express = require('express');
const taskController = require('../controller/taskController');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth);
router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;