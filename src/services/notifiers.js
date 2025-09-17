'use strict';

const twilio = require('twilio');
const admin = require('firebase-admin');
const { getIO } = require('../sockets');
const { logger } = require('../utils/logger');

let twilioClient;
function getTwilio() {
	if (!twilioClient && process.env.TWILIO_SID && process.env.TWILIO_TOKEN) {
		twilioClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
	}
	return twilioClient;
}

function initFirebase() {
	try {
		if (!admin.apps.length && process.env.GOOGLE_APPLICATION_CREDENTIALS) {
			admin.initializeApp({ credential: admin.credential.applicationDefault() });
		}
	} catch (err) {
		logger.error('Failed to init Firebase', { message: err.message });
	}
}

async function sendSMS(to, body) {
	const client = getTwilio();
	if (!client || !process.env.TWILIO_FROM) return false;
	await client.messages.create({ to, from: process.env.TWILIO_FROM, body });
	return true;
}

async function sendPush(token, payload) {
	initFirebase();
	if (!admin.apps.length) return false;
	await admin.messaging().send({ token, notification: payload });
	return true;
}

function sendInApp(patientId, payload) {
	try { getIO().emit(`notify:${patientId}`, payload); } catch (_) {}
}

module.exports = { sendSMS, sendPush, sendInApp };
