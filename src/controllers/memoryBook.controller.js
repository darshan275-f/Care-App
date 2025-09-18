'use strict';

const MemoryBook = require('../models/MemoryBook');
const Patient = require('../models/Patient');

async function list(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const memories = await MemoryBook.find({ patient: patient._id }).sort({ date: -1 });
	return res.json({ memories });
}

async function create(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const memory = await MemoryBook.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ memory });
}

async function getById(req, res) {
	const { id } = req.params;
	const memory = await MemoryBook.findById(id);
	if (!memory) return res.status(404).json({ message: 'Memory not found' });
	return res.json({ memory });
}

async function update(req, res) {
	const { id } = req.params;
	const memory = await MemoryBook.findByIdAndUpdate(id, req.body, { new: true });
	if (!memory) return res.status(404).json({ message: 'Memory not found' });
	return res.json({ memory });
}

async function remove(req, res) {
	const { id } = req.params;
	const memory = await MemoryBook.findByIdAndDelete(id);
	if (!memory) return res.status(404).json({ message: 'Memory not found' });
	return res.status(204).send();
}

module.exports = { list, create, getById, update, remove };
