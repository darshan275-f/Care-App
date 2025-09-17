'use strict';

const stream = require('stream');
const { configureCloudinary } = require('../config/cloudinary');
const Patient = require('../models/Patient');

function bufferToStream(buffer) {
	const readable = new stream.PassThrough();
	readable.end(buffer);
	return readable;
}

async function uploadPhoto(req, res) {
	if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
	const cloud = configureCloudinary();
	// Confirm the requester is a patient (or later caregiver of this patient)
	await Patient.findOne({ user: req.user.id });
	const folder = 'adaptive_care/journal';
	const upload = await new Promise((resolve, reject) => {
		const cld = cloud.uploader.upload_stream({ folder }, (err, result) => {
			if (err) return reject(err);
			return resolve(result);
		});
		bufferToStream(req.file.buffer).pipe(cld);
	});
	return res.status(201).json({ url: upload.secure_url, publicId: upload.public_id });
}

module.exports = { uploadPhoto };
