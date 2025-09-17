'use strict';

const Mood = require('../models/Mood');
const JournalEntry = require('../models/JournalEntry');
const Patient = require('../models/Patient');

function simpleMovingAverage(values, window) {
	if (values.length < window) return null;
	let sum = 0;
	for (let i = values.length - window; i < values.length; i++) sum += values[i];
	return sum / window;
}

async function trends(req, res) {
	const patient = await Patient.findOne({ user: req.user.id });
	const last14 = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
	const moods = await Mood.find({ patient: patient._id, createdAt: { $gte: last14 } }).sort({ createdAt: 1 });
	const entriesCount = await JournalEntry.countDocuments({ patient: patient._id, createdAt: { $gte: last14 } });
	const scores = moods.map((m) => m.score);
	const avgMood = scores.length ? scores.reduce((s, v) => s + v, 0) / scores.length : null;
	const sma3 = simpleMovingAverage(scores, 3);
	const sma5 = simpleMovingAverage(scores, 5);
	let prediction = null;
	if (sma3 && sma5) {
		prediction = sma3 > sma5 ? 'improving' : sma3 < sma5 ? 'declining' : 'stable';
	}
	return res.json({ avgMood, moods, entriesCount, prediction });
}

module.exports = { trends };
