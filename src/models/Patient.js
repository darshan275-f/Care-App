'use strict';

const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema(
	{
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
		stage: { type: String, enum: ['early', 'mid', 'late'], default: 'early' },
		primaryCaregiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
		caregivers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
		preferences: {
			voiceReminders: { type: Boolean, default: true },
			textSize: { type: String, enum: ['small', 'medium', 'large'], default: 'large' },
			contrastMode: { type: String, enum: ['light', 'dark', 'high'], default: 'high' },
		},
		profile: {
			dateOfBirth: Date,
			address: String,
			emergencyContact: String,
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Patient', PatientSchema);
