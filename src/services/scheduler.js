'use strict';

const cron = require('node-cron');
const dayjs = require('dayjs');
const Reminder = require('../models/Reminder');
const Patient = require('../models/Patient');
const { getIO } = require('../sockets');
const { sendSMS, sendPush, sendInApp } = require('./notifiers');
const { logger } = require('../utils/logger');

let task;

async function dispatchDueReminders() {
	const now = new Date();
	const inNextMinute = new Date(now.getTime() + 60 * 1000);
	const due = await Reminder.find({ when: { $gte: now, $lt: inNextMinute }, status: 'pending' });
	for (const reminder of due) {
		try {
			sendInApp(reminder.patient.toString(), {
				id: reminder._id,
				title: reminder.title,
				description: reminder.description,
				when: reminder.when,
				channel: reminder.channel,
			});
			// Optionally use sendSMS / sendPush once user profile has phone or fcmToken
			reminder.status = 'sent';
			await reminder.save();
			logger.info('Dispatched reminder', { id: reminder._id });
		} catch (err) {
			logger.error('Failed to dispatch reminder', { id: reminder._id, message: err.message });
		}
	}
}

function startScheduler() {
	if (task) return;
	task = cron.schedule('* * * * *', async () => {
		try {
			await dispatchDueReminders();
		} catch (err) {
			logger.error('Scheduler error', { message: err.message });
		}
	});
	logger.info('Reminder scheduler started (every minute)');
}

module.exports = { startScheduler };
