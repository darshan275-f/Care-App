'use strict';

const JournalEntry = require('../models/JournalEntry');
const Patient = require('../models/Patient');
const { configureCloudinary } = require('../config/cloudinary');

async function list(req, res) {
	
	const patient = await Patient.findOne({ user: req.user.id });
	const items = await JournalEntry.find({ patient: patient._id }).sort({ createdAt: -1 });
	return res.json({ entries: items });
}

async function create(req, res) {
	
	const patient = await Patient.findOne({ user: req.user.id });
	const item = await JournalEntry.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ entry: item });
}

async function update(req, res) {
	const { id } = req.params;
	const item = await JournalEntry.findByIdAndUpdate(id, req.body, { new: true });
	return res.json({ entry: item });
}

async function remove(req, res) {
	const { id } = req.params;
	await JournalEntry.findByIdAndDelete(id);
	return res.status(204).send();
}

module.exports = { list, create, update, remove };
