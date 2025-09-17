'use strict';

const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema(
	{
		patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
		title: { type: String, required: true },
		steps: [{
			text: { type: String, required: true },
			completed: { type: Boolean, default: false },
		}],
		context: { type: String },
		status: { type: String, enum: ['pending', 'in_progress', 'completed'], default: 'pending' },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Task', TaskSchema);
