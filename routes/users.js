const express = require('express');
const router = express.Router();
const usersController = require('../users/controller');
const { isAdmin } = require('../inc/auth');

router.get('/', isAdmin, usersController.list);
router.get('/add', isAdmin, usersController.addPage);
router.post('/add', isAdmin, usersController.add);
router.get('/makeadmin', usersController.makeAdmin);
router.get('/remove/:id', isAdmin, usersController.remove);
router.get('/edit/:id', isAdmin, usersController.editPage);
router.post('/edit/:id', isAdmin, usersController.update);

module.exports = router;