'use strict';

const Patient = require('../models/Patient');

async function canAccessPatient(userId, patientId) {
	const patient = await Patient.findById(patientId).lean();
	if (!patient) return false;
	if (patient.user.toString() === userId) return true; // patient self
	if (patient.primaryCaregiver && patient.primaryCaregiver.toString() === userId) return true;
	if (patient.caregivers && patient.caregivers.some((c) => c.toString() === userId)) return true;
	return false;
}

module.exports = { canAccessPatient };
