'use strict';

require('dotenv').config();
const mongoose = require('mongoose');
const { connectToDatabase } = require('../config/db');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Mood = require('../models/Mood');

(async () => {
	await connectToDatabase();
	await User.deleteMany({ email: { $in: ['patient@example.com', 'caregiver@example.com'] } });
	const patientUser = await User.create({
		name: 'Alice Patient',
		email: 'patient@example.com',
		passwordHash: await User.hashPassword('password123'),
		role: 'patient',
	});
	const caregiverUser = await User.create({
		name: 'Bob Caregiver',
		email: 'caregiver@example.com',
		passwordHash: await User.hashPassword('password123'),
		role: 'caregiver',
	});
	let patient = await Patient.findOne({ user: patientUser._id });
	if (!patient) patient = await Patient.create({ user: patientUser._id, primaryCaregiver: caregiverUser._id, caregivers: [caregiverUser._id] });
	await Mood.create({ patient: patient._id, score: 3, note: 'Okay' });
	await Mood.create({ patient: patient._id, score: 4, note: 'Good' });
	await Mood.create({ patient: patient._id, score: 2, note: 'Low' });
	console.log('Seed complete');
	await mongoose.connection.close();
	process.exit(0);
})();
