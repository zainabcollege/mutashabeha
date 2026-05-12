console.log('--- BACKEND STARTING ---');

try {
    console.log('1. Testing config/database.js...');
    const db = require('./config/database');
    console.log('✅ Database loaded.');

    console.log('2. Testing middleware/errorHandler.js...');
    const errorHandler = require('./middleware/errorHandler');
    console.log('✅ ErrorHandler loaded.');

    console.log('3. Testing utils/responseFormatter.js...');
    const fmt = require('./utils/responseFormatter');
    console.log('✅ Formatter loaded.');

    console.log('4. Testing utils/marhalaMapper.js...');
    const mapper = require('./utils/marhalaMapper');
    console.log('✅ Mapper loaded.');

    console.log('5. Testing utils/surahNames.js...');
    const names = require('./utils/surahNames');
    console.log('✅ Names loaded.');

    console.log('6. Testing modules/auth/auth.routes.js...');
    const authRoutes = require('./modules/auth/auth.routes');
    console.log('✅ Auth routes loaded.');

    console.log('7. Testing modules/ayah/ayah.routes.js...');
    const ayahRoutes = require('./modules/ayah/ayah.routes');
    console.log('✅ Ayah routes loaded.');

    console.log('8. Testing modules/similarity/similarity.routes.js...');
    const similarityRoutes = require('./modules/similarity/similarity.routes');
    console.log('✅ Similarity routes loaded.');

    console.log('9. Testing modules/diary/diary.routes.js...');
    const diaryRoutes = require('./modules/diary/diary.routes');
    console.log('✅ Diary routes loaded.');

    console.log('10. Testing modules/analytics/analytics.routes.js...');
    const analyticsRoutes = require('./modules/analytics/analytics.routes');
    console.log('✅ Analytics routes loaded.');

    console.log('11. Testing modules/tasks/task.routes.js...');
    const taskRoutes = require('./modules/tasks/task.routes');
    console.log('✅ Task routes loaded.');

    console.log('--- ALL MODULES LOADED SUCCESSFULLY ---');

    const express = require('express');
    const cors = require('cors');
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

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`\n✅ SERVER RUNNING SUCCESSFULLY on http://localhost:${PORT}\n`));
} catch (err) {
    console.error('\n❌ FATAL STARTUP ERROR:');
    console.error(err.message);
    console.error(err.stack);
    process.exit(1);
}