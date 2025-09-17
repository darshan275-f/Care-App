'use strict';

const { validationResult } = require('express-validator');
const User = require('../models/User');
const Patient = require('../models/Patient');
const { signToken } = require('../middleware/auth');

async function register(req, res) {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

	const { name, email, password, role } = req.body;
	const exists = await User.findOne({ email });
	if (exists) return res.status(409).json({ message: 'Email already in use' });

	const passwordHash = await User.hashPassword(password);
	const user = await User.create({ name, email, passwordHash, role: role || 'patient' });

	if (user.role === 'patient') {
		await Patient.create({ user: user._id });
	}

	const token = signToken(user);
	return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

async function login(req, res) {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	const { email, password } = req.body;
	const user = await User.findOne({ email });
	if (!user) return res.status(401).json({ message: 'Invalid credentials' });
	const ok = await user.comparePassword(password);
	if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
	const token = signToken(user);
	return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

async function me(req, res) {
	const user = await User.findById(req.user.id).select('-passwordHash');
	return res.json({ user });
}

module.exports = { register, login, me };
