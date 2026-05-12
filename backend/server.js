const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Module routes
const authRoutes = require('./modules/auth/auth.routes');
const ayahRoutes = require('./modules/ayah/ayah.routes');
const similarityRoutes = require('./modules/similarity/similarity.routes');
const diaryRoutes = require('./modules/diary/diary.routes');
const analyticsRoutes = require('./modules/analytics/analytics.routes');
const taskRoutes = require('./modules/tasks/task.routes');

const app = express();
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:3001'], credentials: true })); 
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/ayah', ayahRoutes);
app.use('/api/similarity', similarityRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'OK' }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));