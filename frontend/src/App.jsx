import { useState } from "react";
import Login from "./components/Login";
import RoomList from "./components/RoomList";
import ChatRoom from "./components/ChatRoom";

export default function App() {
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [currentRoom, setCurrentRoom] = useState(null);

  const handleLogin = (username) => {
    setUsername(username);
  };

  const handleJoinRoom = (room) => {
    setCurrentRoom(room);
  };

  const handleLeave = () => {
    setCurrentRoom(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUsername(null);
    setCurrentRoom(null);
  };

  if (!username) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <div style={{
        padding: "10px 20px", background: "#f0f0f0",
        display: "flex", justifyContent: "space-between"
      }}>
        <span>👋 Welcome, <strong>{username}</strong></span>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {currentRoom ? (
        <ChatRoom
          room={currentRoom}
          username={username}
          onLeave={handleLeave}
        />
      ) : (
        <RoomList onJoinRoom={handleJoinRoom} />
      )}
    </div>
  );
}