import { useState, useEffect } from "react";
import { connect, sendMessage } from "./websocket";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [username, setUsername] = useState("");
  const [receiver, setReceiver] = useState("");
  const [entered, setEntered] = useState(false);

  // Connect after login
  useEffect(() => {
    if (entered) {
      connect(username, (msg) => {
        setMessages((prev) => [...prev, msg]);
      });
    }
  }, [entered]);

  const handleSend = () => {
    if (!text || !receiver) return;

    const newMessage = {
      sender: username,
      receiver: receiver,
      content: text,
    };

    sendMessage(newMessage);
    setText("");
  };

  // LOGIN SCREEN
  if (!entered) {
    return (
      <div className="login-container">
        <h2>Enter Username</h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <button onClick={() => setEntered(true)}>Join</button>
      </div>
    );
  }

  return (
    <div className="app">
      <h2 className="title">Chat App</h2>

      {/* Receiver Input */}
      <div style={{ padding: "10px" }}>
        <input
          placeholder="Send to (username)"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
        />
      </div>

      {/* Chat Box */}
      <div className="chat-box">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`message ${
              m.sender === username ? "my-message" : "other-message"
            }`}
          >
            <span className="sender">{m.sender}</span>
            <span className="text">{m.content}</span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="input-box">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;