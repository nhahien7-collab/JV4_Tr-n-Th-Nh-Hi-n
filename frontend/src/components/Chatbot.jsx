import { useState } from "react";
import api from "../services/api";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Xin chào, mình là moore shop. Bạn cần tư vấn sản phẩm nào?",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userText = message;

    setMessages((prev) => [
      ...prev,
      { from: "user", text: userText },
    ]);

    setMessage("");

    try {
      const res = await api.post("/chat", {
        message: userText,
      });

      setMessages((prev) => [
        ...prev,
        { from: "bot", text: res.data },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Xin lỗi, chatbot đang gặp lỗi. Bạn thử lại sau nha.",
        },
      ]);
    }
  };

  return (
    <>
      <button className="chatbot-toggle" onClick={() => setOpen(!open)}>
        💬
      </button>

      {open && (
        <div className="chatbot-box">
          <div className="chatbot-header">
            <div>
              <strong>MOORE AI</strong>
              <p>Tư vấn mua hàng</p>
            </div>

            <button onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="chatbot-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.from === "user"
                    ? "chat-message user-message"
                    : "chat-message bot-message"
                }
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              placeholder="Nhập câu hỏi..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button onClick={sendMessage}>Gửi</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;