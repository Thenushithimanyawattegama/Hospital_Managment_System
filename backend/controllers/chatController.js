const Chat = require("../models/chatModel");

exports.send = (req, res) => {
  const { sender_id, receiver_id, sender_role, message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message required" });
  }

  Chat.sendMessage(
    { sender_id, receiver_id, sender_role, message },
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({ success: true });
    }
  );
};

exports.get = (req, res) => {
  const { user1, user2 } = req.params;

  Chat.getMessages(user1, user2, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};