'use strict';

const Task = require('../models/Task');
const Patient = require('../models/Patient');

async function list(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const items = await Task.find({ patient: patient._id }).sort({ createdAt: -1 });
	return res.json({ tasks: items });
}

async function create(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const item = await Task.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ task: item });
}

async function update(req, res) {
	const { id } = req.params;
	const item = await Task.findByIdAndUpdate(id, req.body, { new: true });
	return res.json({ task: item });
}

async function remove(req, res) {
	const { id } = req.params;
	await Task.findByIdAndDelete(id);
	return res.status(204).send();
}

module.exports = { list, create, update, remove };
