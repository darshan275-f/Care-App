'use strict';

const Medication = require('../models/Medication');
const Patient = require('../models/Patient');

async function list(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const meds = await Medication.find({ patient: patient._id });
	return res.json({ medications: meds });
}

async function create(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const med = await Medication.create({ ...req.body, patient: patient._id });
	return res.status(201).json({ medication: med });
}

async function update(req, res) {
	const { id } = req.params;
	const med = await Medication.findByIdAndUpdate(id, req.body, { new: true });
	return res.json({ medication: med });
}

async function remove(req, res) {
	const { id } = req.params;
	await Medication.findByIdAndDelete(id);
	return res.status(204).send();
}

module.exports = { list, create, update, remove };
