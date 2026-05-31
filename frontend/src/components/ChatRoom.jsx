import { useState, useEffect, useRef } from "react";
import { getRoomMessages, leaveRoom } from "../services/api";
import useWebSocket from "../hooks/useWebSocket";

export default function ChatRoom({ room, username, onLeave }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);
    const token = localStorage.getItem("token");

    const onMessageReceived = (message) => {
        setMessages(prev => [...prev, message]);
    };

    const { connected, sendMessage, sendLeave } = useWebSocket(
        room.id, token, onMessageReceived
    );

    useEffect(() => {
        fetchHistory();
    }, [room.id]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const fetchHistory = async () => {
        try {
            const response = await getRoomMessages(room.id);
            setMessages(response.data);
        } catch (err) {
            console.error("Failed to load messages", err);
        }
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (input.trim()) {
            sendMessage(input);
            setInput("");
        }
    };

    const handleLeave = async () => {
        sendLeave();
        try {
            await leaveRoom(room.id);
        } catch (err) {
            console.error("Failed to leave room", err);
        }
        onLeave();
    };

    return (
        <div style={{ maxWidth: 700, margin: "20px auto", padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2>{room.name}</h2>
                <div>
                    <span>{connected ? "🟢 Connected" : "🔴 Disconnected"}</span>
                    <button onClick={handleLeave} style={{ marginLeft: 10 }}>Leave Room</button>
                </div>
            </div>

            <div style={{ height: 400, overflowY: "auto", border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{
                        marginBottom: 8,
                        textAlign: msg.sender === username ? "right" : "left"
                    }}>
                        {msg.type === "JOIN" && (
                            <em style={{ color: "gray" }}>{msg.sender} joined the room</em>
                        )}
                        {msg.type === "LEAVE" && (
                            <em style={{ color: "gray" }}>{msg.sender} left the room</em>
                        )}
                        {msg.type === "CHAT" && (
                            <div>
                                <strong>{msg.sender === username ? "You" : msg.sender}:</strong> {msg.content}
                            </div>
                        )}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} style={{ display: "flex", gap: 10 }}>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Type a message..."
                    style={{ flex: 1 }}
                />
                <button type="submit" disabled={!connected}>Send</button>
            </form>
        </div>
    );
}