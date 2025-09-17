'use strict';

const { logger } = require('../utils/logger');

function notFoundHandler(_req, res, _next) {
	return res.status(404).json({ message: 'Not Found' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
	const status = err.status || 500;
	const message = err.message || 'Internal Server Error';
	logger.error(message, { status, stack: err.stack });
	return res.status(status).json({ message });
}

module.exports = { errorHandler, notFoundHandler };
