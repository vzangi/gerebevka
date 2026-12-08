const express = require('express');
const router = express.Router();
const drawsController = require('../draws/controller');
const { isAdmin } = require('../inc/auth');

router.get('/', drawsController.myDraws);
router.get('/list', isAdmin, drawsController.allDraws);
router.get('/add', isAdmin, drawsController.addPage);
router.post('/add', isAdmin, drawsController.add);
router.get('/remove/:id', isAdmin, drawsController.remove);
router.get('/show/:id', drawsController.show);
router.get('/select/:id', drawsController.selectDrawItem);

module.exports = router;