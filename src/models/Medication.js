'use strict';

const mongoose = require('mongoose');

const MedicationSchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		name: { type: String, required: true },
		dosage: { type: String },
		instructions: { type: String },
		schedule: [
			{
				time: { type: String, required: true }, // "08:00"
				daysOfWeek: [{ type: Number }], // 0-6
			}
		],
		active: { type: Boolean, default: true },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Medication', MedicationSchema);
