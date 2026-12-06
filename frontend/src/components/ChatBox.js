import { useEffect, useState } from "react";
import API from "../services/api";

export default function ChatBox({ patient_id, doctor_name }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // LOAD MESSAGES
  const loadMessages = async () => {
    try {
      const res = await API.get(`/messages/${patient_id}`);
      setMessages(res.data);
    } catch (err) {
      console.log("Load error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (patient_id) loadMessages();
  }, [patient_id]);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      console.log("Sending message...");

      const res = await API.post("/send", {
        patient_id,
        doctor_name,
        message: text,
      });

      console.log("Sent:", res.data);

      setText("");
      loadMessages();
    } catch (err) {
      console.log("Send error:", err.response?.data || err.message);
    }
  };

  return (
    <div style={{ padding: "10px", border: "1px solid #ccc" }}>
      <h3>Chat</h3>

      {/* Messages */}
      <div style={{ maxHeight: "200px", overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.doctor_name}:</b> {m.message}
          </div>
        ))}
      </div>

      {/* Input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
      />

      {/* SEND BUTTON */}
      <button onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}