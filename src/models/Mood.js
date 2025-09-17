'use strict';

const mongoose = require('mongoose');

const MoodSchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		score: { type: Number, min: 1, max: 5, required: true },
		note: { type: String },
		source: { type: String, enum: ['self', 'caregiver', 'inferred'], default: 'self' },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Mood', MoodSchema);
