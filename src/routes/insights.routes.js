'use strict';

const router = require('express').Router();
const { authRequired, requireRole } = require('../middleware/auth');
const { trends } = require('../controllers/insights.controller');

router.get('/trends', authRequired, trends);

module.exports = router;
