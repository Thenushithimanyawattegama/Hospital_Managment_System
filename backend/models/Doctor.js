const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  education: String,
  experience: String,
  cv: String, // file path
  status: {
    type: String,
    default: "pending",
  },
});

module.exports = mongoose.model("Doctor", doctorSchema);