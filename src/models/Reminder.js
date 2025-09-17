'use strict';

const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		type: { type: String, enum: ['medication', 'task', 'appointment', 'custom'], required: true },
		title: { type: String, required: true },
		description: { type: String },
		when: { type: Date, required: true },
		channel: { type: String, enum: ['text', 'voice', 'both'], default: 'both' },
		status: { type: String, enum: ['pending', 'sent', 'acknowledged', 'missed'], default: 'pending' },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Reminder', ReminderSchema);
