'use strict';

const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const ctrl = require('../controllers/mood.controller');

router.get('/', authRequired, ctrl.list);
router.post('/', authRequired, ctrl.create);

module.exports = router;
