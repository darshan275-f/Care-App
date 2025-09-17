'use strict';

const Reminder = require('../models/Reminder');
const Patient = require('../models/Patient');

async function list(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const items = await Reminder.find({ patient: patient._id }).sort({ when: 1 });
	return res.json({ reminders: items });
}

async function create(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const item = await Reminder.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ reminder: item });
}

async function update(req, res) {
	const { id } = req.params;
	const item = await Reminder.findByIdAndUpdate(id, req.body, { new: true });
	return res.json({ reminder: item });
}

async function remove(req, res) {
	const { id } = req.params;
	await Reminder.findByIdAndDelete(id);
	return res.status(204).send();
}

module.exports = { list, create, update, remove };
