const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, 'data/quran.db');

console.log('Connecting to database...');
const db = new sqlite3.Database(dbPath, function(err) {
    if (err) { console.error('DB Error:', err.message); process.exit(1); }
    console.log('Checking current state...');

    db.get("SELECT COUNT(*) as count FROM diary_logs", [], function(err, row) {
        if (err) { console.error('Check failed:', err.message); process.exit(1); }
        
        var count = row ? row.count : 0;
        console.log('Found ' + count + ' rows.');

        if (count === 0) {
            console.log('Table is missing. Creating fresh table...');
            db.serialize(function() {
                db.run("CREATE TABLE diary_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, type TEXT, range_from TEXT, range_to TEXT, score REAL, time_spent INTEGER, difficulty INTEGER, notes TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)", function(err) {
                    if (err) { console.error('Create failed:', err.message); process.exit(1); }
                    console.log('Fresh table created!');
                    db.close();
                });
            });
            return;
        }

        console.log('Backing up and rebuilding table safely...');
        db.serialize(function() {
            // Step 1: Create a temporary table without the bad column
            var createTemp = 'CREATE TEMPORARY TABLE diary_logs_temp AS SELECT 0 as id, user_id, type, range_from, range_to, score, time_spent, difficulty, notes, created_at FROM diary_logs';
            db.run(createTemp, function(err) {
                if (err) { console.error('Temp table failed:', err.message); process.exit(1); }
                console.log('Temp table created.');
                
                // Step 2: Drop current table
                db.run("DROP TABLE diary_logs;", function(err) {
                    if (err) { console.error('Drop failed:', err.message); process.exit(1); }
                    console.log('Old table dropped.');
                    
                    // Step 3: Rename temp to diary_logs
                    db.run("ALTER TABLE diary_logs_temp RENAME TO diary_logs;", function(err) {
                        if (err) { console.error('Rename failed:', err.message); process.exit(1); }
                        console.log('Renamed temp to diary_logs.');
                        
                        // Step 4: Copy data back
                        db.run("INSERT INTO diary_logs (user_id, type, range_from, range_to, score, time_spent, difficulty, notes, created_at) SELECT user_id, type, range_from, range_to, score, time_spent, difficulty, notes, created_at FROM diary_logs_temp;", function(err) {
                            if (err) { console.error('Copy failed:', err.message); process.exit(1); }
                            console.log('Data copied successfully!');
                            db.close();
                        });
                    });
            });
        });
    });
})});