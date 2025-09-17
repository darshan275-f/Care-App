'use strict';

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, unique: true, lowercase: true, index: true },
		passwordHash: { type: String, required: true },
		role: { type: String, enum: ['patient', 'caregiver', 'admin'], default: 'patient' },
		phone: { type: String },
	},
	{ timestamps: true }
);

UserSchema.methods.comparePassword = async function (plain) {
	return bcrypt.compare(plain, this.passwordHash);
};

UserSchema.statics.hashPassword = async function (plain) {
	const saltRounds = 10;
	return bcrypt.hash(plain, saltRounds);
};

module.exports = mongoose.model('User', UserSchema);
