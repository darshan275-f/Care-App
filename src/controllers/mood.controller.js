'use strict';

const Mood = require('../models/Mood');
const Patient = require('../models/Patient');

async function list(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const items = await Mood.find({ patient: patient._id }).sort({ createdAt: -1 });
	return res.json({ moods: items });
}

async function create(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const item = await Mood.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ mood: item });
}

module.exports = { list, create };
