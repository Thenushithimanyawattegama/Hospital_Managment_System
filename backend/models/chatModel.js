const db = require("../config/db");

exports.sendMessage = (data, callback) => {
  const sql =
    "INSERT INTO messages (sender_id, receiver_id, sender_role, message) VALUES (?, ?, ?, ?)";
  db.query(
    sql,
    [data.sender_id, data.receiver_id, data.sender_role, data.message],
    callback
  );
};

exports.getMessages = (user1, user2, callback) => {
  const sql = `
    SELECT * FROM messages
    WHERE (sender_id=? AND receiver_id=?)
    OR (sender_id=? AND receiver_id=?)
    ORDER BY created_at ASC
  `;
  db.query(sql, [user1, user2, user2, user1], callback);
};