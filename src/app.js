'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { httpStream } = require('./utils/logger');

const authRoutes = require('./routes/auth.routes');
const patientRoutes = require('./routes/patient.routes');
const medicationRoutes = require('./routes/medication.routes');
const reminderRoutes = require('./routes/reminder.routes');
const journalRoutes = require('./routes/journal.routes');
const moodRoutes = require('./routes/mood.routes');
const taskRoutes = require('./routes/task.routes');
const insightsRoutes = require('./routes/insights.routes');
const uploadRoutes = require('./routes/upload.routes');
const memoryBookRoutes = require('./routes/memoryBook.routes');

const app = express();

const corsOrigins = (process.env.CORS_ORIGINS || '').split(',').filter(Boolean);
app.use(cors({
	origin: (origin, callback) => {
		if (!origin || corsOrigins.length === 0 || corsOrigins.includes(origin)) {
			return callback(null, true);
		}
		return callback(new Error('Not allowed by CORS'));
	},
	credentials: true,
}));

app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('combined', { stream: httpStream }));

app.get('/health', (_req, res) => {
	res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/medications', medicationRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/journals', journalRoutes);
app.use('/api/moods', moodRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/insights', insightsRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/memory-book', memoryBookRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
