'use strict';

const mongoose = require('mongoose');

const MemoryBookSchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		date: { type: Date, required: true },
		location: { type: String, required: true },
		title: { type: String, required: true },
		people: [{ type: String }],
		mood: { type: String, required: true },
		category: { type: String, required: true },
		photos: [{ type: String }],
		description: { type: String },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('MemoryBook', MemoryBookSchema);
