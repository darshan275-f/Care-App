'use strict';

const Patient = require('../models/Patient');
const User = require('../models/User');

async function getMyPatient(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	return res.json({ patient });
}

async function updateMyPatient(req, res) {
	const updates = req.body;
	const patient = await Patient.findOneAndUpdate({ user: req.user.id }, updates, { new: true, upsert: true });
	return res.json({ patient });
}

async function linkCaregiver(req, res) {
	const { caregiverEmail, primary } = req.body;
	const caregiver = await User.findOne({ email: caregiverEmail });
	if (!caregiver) return res.status(404).json({ message: 'Caregiver not found' });
	const patient = await Patient.findOne({ user: req.user.id });
	if (!patient) return res.status(404).json({ message: 'Patient not found' });
	if (primary) patient.primaryCaregiver = caregiver._id;
	if (!patient.caregivers) patient.caregivers = [];
	if (!patient.caregivers.some((c) => c.toString() === caregiver._id.toString())) {
		patient.caregivers.push(caregiver._id);
	}
	await patient.save();
	return res.json({ patient });
}

module.exports = { getMyPatient, updateMyPatient, linkCaregiver };
