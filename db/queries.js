const pool = require("./pool");

async function getAllMessages(){
    const { rows } = await pool.query("SELECT * FROM messages");
    return rows;
}

async function insertMessage(messageToInsert, username){
    await pool.query(`INSERT INTO messages (message, "user") VALUES ($1, $2)`, [messageToInsert, username]);
}

module.exports = {
    getAllMessages,
    insertMessage
}