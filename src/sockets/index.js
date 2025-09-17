'use strict';

const { Server } = require('socket.io');
const { logger } = require('../utils/logger');

let io;

function initializeSocket(httpServer) {
	io = new Server(httpServer, {
		cors: {
			origin: (process.env.CORS_ORIGINS || '').split(',').filter(Boolean),
			credentials: true,
		},
	});

	io.on('connection', (socket) => {
		logger.info('Client connected to WebSocket');
		socket.on('disconnect', () => logger.info('Client disconnected'));
	});
}

function getIO() {
	if (!io) throw new Error('Socket.io not initialized');
	return io;
}

module.exports = { initializeSocket, getIO };
