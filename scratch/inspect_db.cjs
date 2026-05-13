const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../server/database.sqlite');
console.log('Opening DB:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  
  db.all("SELECT id, name, username, email FROM Users", (err, rows) => {
    if (err) {
      console.error('Query Error:', err.message);
    } else {
      console.log('--- USER LIST ---');
      console.log(JSON.stringify(rows, null, 2));
      console.log('-----------------');
    }
    db.close();
  });
});
