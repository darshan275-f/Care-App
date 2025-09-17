'use strict';

const mongoose = require('mongoose');

const JournalEntrySchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		title: { type: String },
		content: { type: String },
		photos: [{ type: String }],
		moodTag: { type: String },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('JournalEntry', JournalEntrySchema);
