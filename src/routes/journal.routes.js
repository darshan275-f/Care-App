'use strict';

const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const ctrl = require('../controllers/journal.controller');
const { upload } = require('../middleware/upload');
router.get('/', authRequired, ctrl.list);
router.post('/', authRequired,upload.single('file'), ctrl.create);
router.put('/:id', authRequired, ctrl.update);
router.delete('/:id', authRequired, ctrl.remove);

module.exports = router;
