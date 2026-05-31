import { useState, useEffect } from "react";
import { getRooms, createRoom, joinRoom } from "../services/api";

export default function RoomList({ onJoinRoom }) {
    const [rooms, setRooms] = useState([]);
    const [newRoomName, setNewRoomName] = useState("");
    const [newRoomDesc, setNewRoomDesc] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            const response = await getRooms();
            setRooms(response.data);
        } catch (err) {
            setError("Failed to load rooms");
        }
    };

    const handleCreateRoom = async (e) => {
        e.preventDefault();
        try {
            await createRoom(newRoomName, newRoomDesc);
            setNewRoomName("");
            setNewRoomDesc("");
            fetchRooms();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create room");
        }
    };

    const handleJoinRoom = async (room) => {
        try {
            await joinRoom(room.id);
        } catch (err) {
            // already a member is fine
        } finally {
            onJoinRoom(room);
        }
    };

    return (
        <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
            <h2>Chat Rooms</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleCreateRoom} style={{ marginBottom: 20 }}>
                <h3>Create Room</h3>
                <input placeholder="Room name" value={newRoomName}
                    onChange={e => setNewRoomName(e.target.value)} required />
                <input placeholder="Description" value={newRoomDesc}
                    onChange={e => setNewRoomDesc(e.target.value)} />
                <button type="submit">Create</button>
            </form>

            <h3>Available Rooms</h3>
            {rooms.map(room => (
                <div key={room.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
                    <h4>{room.name}</h4>
                    <p>{room.description}</p>
                    <p>Members: {room.members?.length || 0}</p>
                    <button onClick={() => handleJoinRoom(room)}>Join</button>
                </div>
            ))}
        </div>
    );
}