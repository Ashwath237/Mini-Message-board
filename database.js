const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./messages.db');

function createTable(){
    const sql=`CREATE TABLE IF NOT EXISTS messages(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        user TEXT NOT NULL,
        added DATETIME DEFAULT CURRENT_TIMESTAMP
        )`;
        db.run(sql);
};

function getMessages(callback){
    const sql = `SELECT * FROM messages`;
    db.all(sql, (err, rows) => {
        callback(err, rows);
    });
}

function addMessage(text, user){
    const sql = `INSERT INTO messages (text, user) VALUES (?, ?)`;
    db.run(sql, [text, user]);
}

module.exports = { createTable, getMessages, addMessage };