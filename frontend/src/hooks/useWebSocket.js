import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

export default function useWebSocket(roomId, token, onMessageReceived) {
    const clientRef = useRef(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        // Create STOMP client
        const client = new Client({
            webSocketFactory: () => new SockJS(import.meta.env.VITE_WS_URL),
            connectHeaders: {
                Authorization: `Bearer ${token}`
            },
            onConnect: () => {
                console.log("WebSocket connected!");
                setConnected(true);
                // Subscribe to room topic
                client.subscribe(`/topic/room.${roomId}`, (message) => {
                    console.log("Message received!", message.body);
                    const body = JSON.parse(message.body);
                    onMessageReceived(body);
                });
                // Send join notification
                client.publish({
                    destination: "/app/chat.join",
                    body: JSON.stringify({ roomId })
                });
            },
            onDisconnect: () => setConnected(false)
        });

        client.activate();
        clientRef.current = client;

        // Cleanup on unmount
        return () => {
            if (clientRef.current) {
                clientRef.current.deactivate();
            }
        };
    }, [roomId]);

    const sendLeave = () => {
        if (clientRef.current?.connected) {
            clientRef.current.publish({
                destination: "/app/chat.leave",
                body: JSON.stringify({ roomId })
            });
        }
    };

    // Function to send a message
    const sendMessage = (content) => {
        console.log("sendMessage called", content, connected, clientRef.current?.connected);
        if (clientRef.current && connected) {
            clientRef.current.publish({
                destination: "/app/chat.send",
                body: JSON.stringify({ content, roomId, type: "CHAT" })
            });
            console.log("Message published!");
        } else {
            console.log("Not connected!", connected);
        }
    };

    return { connected, sendMessage, sendLeave };
}