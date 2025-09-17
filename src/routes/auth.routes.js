'use strict';

const router = require('express').Router();
const { body } = require('express-validator');
const { register, login, me } = require('../controllers/auth.controller');
const { authRequired } = require('../middleware/auth');

router.post(
	'/register',
	[
		body('name').isString().isLength({ min: 2 }),
		body('email').isEmail(),
		body('password').isLength({ min: 6 }),
		body('role').optional().isIn(['patient', 'caregiver', 'admin']),
	],
	register
);

router.post('/login', [body('email').isEmail(), body('password').isString()], login);
router.get('/me', authRequired, me);

module.exports = router;
