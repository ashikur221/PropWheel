import { useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const SOCKET_SERVER_URL = "https://your-socket-server.com"; // replace with your socket server url
const API_BASE_URL = "https://your-api.com"; // replace with your API base URL

function VehicleChat({ vehicleId, userId }) {
    const [chat, setChat] = useState(null); // to store chat details after API call
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState("");

    // Function to start/get chat conversation
    const startChat = async () => {
        try {
            const response = await axios.post(`${API_BASE_URL}/chats`, {
                vehicleId: vehicleId,
            });
            if (response.data.success) {
                const chatData = response.data.data;
                setChat(chatData);

                // Step 2: Connect socket after getting chat ID
                const newSocket = io(SOCKET_SERVER_URL, {
                    query: { chatId: chatData._id, userId }, // Send chatId & userId as query params
                });

                // Listen for new messages
                newSocket.on("message", (message) => {
                    setMessages((prev) => [...prev, message]);
                });

                setSocket(newSocket);
            }
        } catch (error) {
            console.error("Failed to start chat", error);
        }
    };

    // Step 3: Send message via socket
    const sendMessage = () => {
        if (socket && inputMessage.trim() !== "") {
            socket.emit("message", {
                chatId: chat._id,
                senderId: userId,
                content: inputMessage.trim(),
                timestamp: new Date().toISOString(),
            });
            setInputMessage("");
        }
    };

    return (
        <div>
            {!chat ? (
                <button onClick={startChat}>Start Chat</button>
            ) : (
                <>
                    <div className="chat-window" style={{ height: 300, overflowY: "auto", border: "1px solid #ccc", marginBottom: 10 }}>
                        {messages.length === 0 && <p>No messages yet.</p>}
                        {messages.map((msg, i) => (
                            <div key={i} style={{ padding: 5, backgroundColor: msg.senderId === userId ? "#def" : "#eee", margin: "5px 0" }}>
                                <b>{msg.senderId === userId ? "You" : "Other"}:</b> {msg.content}
                                <div style={{ fontSize: 10, color: "#666" }}>{new Date(msg.timestamp).toLocaleTimeString()}</div>
                            </div>
                        ))}
                    </div>

                    <input
                        type="text"
                        placeholder="Type a message"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    />
                    <button onClick={sendMessage}>Send</button>
                </>
            )}
        </div>
    );
}

export default VehicleChat;
