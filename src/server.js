'use strict';

require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectToDatabase } = require('./config/db');
const { initializeSocket } = require('./sockets');
const { startScheduler } = require('./services/scheduler');
const { logger } = require('./utils/logger');

const PORT = process.env.PORT || 4000;

(async () => {
	try {
		await connectToDatabase();
		const server = http.createServer(app);
		initializeSocket(server);
		startScheduler();
		server.listen(PORT, () => {
			logger.info(`Server listening on port ${PORT}`);
		});
	} catch (error) {
		logger.error('Failed to start server', { error });
		process.exit(1);
	}
})();
