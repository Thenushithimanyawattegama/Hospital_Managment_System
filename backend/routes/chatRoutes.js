const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");

router.post("/send", chatController.send);
router.get("/:user1/:user2", chatController.get);

module.exports = router;