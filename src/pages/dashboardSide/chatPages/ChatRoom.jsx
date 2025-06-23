// components/ChatRoom.js
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuHeart, LuSend, LuThumbsUp, LuChevronLeft } from "react-icons/lu";
import { FaRegSmile } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";

const ChatRoom = () => {
    const { chatId } = useParams();
    const navigate = useNavigate();

    const dummyMessages = [
        {
            id: "m1",
            text: "Hi, is this vehicle still available?",
            sender: "other",
            createdAt: new Date().toISOString(),
        },
        {
            id: "m2",
            text: "Yes, it is available!",
            sender: "me",
            createdAt: new Date().toISOString(),
        },
    ];

    const dummyChat = {
        _id: "chat1",
        vehicle: {
            make: "Toyota",
            model: "Corolla",
            images: ["https://source.unsplash.com/100x100/?toyota"],
        },
        seller: {
            name: "Jane Doe",
            avatar: "https://i.pravatar.cc/40?img=5",
        },
    };

    const chats = [dummyChat];
    const activeChat = dummyChat;
    const [messages, setMessages] = useState(dummyMessages);
    const [newMessage, setNewMessage] = useState("");
    const [reactingTo, setReactingTo] = useState(null);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async () => {
        if (newMessage.trim() === "") return;
        const newMsg = {
            id: Math.random().toString(),
            text: newMessage,
            sender: "me",
            createdAt: new Date().toISOString(),
        };
        setMessages(prev => [...prev, newMsg]);
        setNewMessage("");
        inputRef.current?.focus();
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleReaction = (messageId, reaction) => {
        console.log(`Reacted ${reaction} to message ${messageId}`);
        setReactingTo(null);
    };

    const toggleReactionMenu = (messageId) => {
        setReactingTo(reactingTo === messageId ? null : messageId);
    };

    const messageVariants = {
        hidden: (message) => ({
            opacity: 0,
            y: 20,
            x: message.sender === "me" ? 50 : -50,
            scale: 0.8,
        }),
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            transition: { type: "spring", damping: 18, stiffness: 220 }
        },
        exit: {
            opacity: 0,
            y: 10,
            scale: 0.8,
            transition: { duration: 0.2 }
        }
    };

    const reactionVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 10 }
    };

    if (!activeChat) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-white dark:bg-slate-950">
                <p className="text-gray-500 dark:text-gray-400">Select a chat to start messaging</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen w-full bg-white dark:bg-slate-950">
            <div className="sticky top-0 z-10 bg-white dark:bg-slate-950 p-4 border-b dark:border-slate-800 flex items-center gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800"
                >
                    <LuChevronLeft size={24} className="text-gray-600 dark:text-gray-300" />
                </button>
                <div className="flex items-center gap-3">
                    <img
                        src={activeChat.vehicle?.images?.[0] || 'https://via.placeholder.com/40'}
                        alt={activeChat.vehicle?.make}
                        className="w-10 h-10 rounded-md object-cover"
                    />
                    <div>
                        <h2 className="font-medium dark:text-white">
                            {activeChat.vehicle?.make} {activeChat.vehicle?.model}
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {activeChat.seller?.name || 'Seller'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 md:p-4">
                <AnimatePresence>
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            variants={messageVariants}
                            custom={message}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            layout
                            className={`mb-4 flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                        >
                            <div className="relative max-w-md flex items-end gap-2">
                                {message.sender === "other" && (
                                    <img
                                        src={activeChat.seller?.avatar || 'https://i.pravatar.cc/40'}
                                        alt="avatar"
                                        className="w-8 h-8 rounded-full"
                                    />
                                )}
                                <div>
                                    <div
                                        className={`px-4 py-2 rounded-high text-sm text-black dark:text-[#d2e5f5] ${message.sender === "me"
                                            ? "bg-blue-50 dark:bg-blue-900/90 rounded-br-none"
                                            : "bg-gray-50 dark:bg-slate-800 rounded-bl-none"
                                            }`}
                                    >
                                        {message.text}
                                    </div>
                                    <div className={`text-xs mt-1 ${message.sender === "me" ? "text-right" : "text-left"} text-gray-500 dark:text-[#abc2d3]/80`}>
                                        {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                                {message.sender === "me" && (
                                    <img
                                        src={'https://i.pravatar.cc/40'}
                                        alt="avatar"
                                        className="w-8 h-8 rounded-full"
                                    />
                                )}

                                {message.reaction && (
                                    <span
                                        title={message.reaction}
                                        onClick={() => toggleReactionMenu(message.id)}
                                        className="absolute -right-2 bottom-2 bg-white dark:bg-slate-800 rounded-full shadow p-[2px] cursor-pointer"
                                    >
                                        {message.reaction === "love" && <LuHeart size={12} color="red" fill="red" />}
                                        {message.reaction === "like" && <LuThumbsUp size={12} color="blue" fill="blue" />}
                                        {message.reaction === "smile" && <FaRegSmile size={12} color="gold" fill="gold" />}
                                    </span>
                                )}

                                {message.sender === "other" && !message.reaction && (
                                    <button
                                        onClick={() => toggleReactionMenu(message.id)}
                                        title="React"
                                        className="absolute bottom-2 -right-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-white p-1 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800"
                                    >
                                        <FaRegSmile size={14} />
                                    </button>
                                )}

                                <AnimatePresence>
                                    {reactingTo === message.id && (
                                        <motion.div
                                            variants={reactionVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            className="absolute -bottom-8 right-0 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full flex p-1 shadow"
                                        >
                                            <button onClick={() => handleReaction(message.id, "love")} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-900">
                                                <LuHeart size={15} color="gray" />
                                            </button>
                                            <button onClick={() => handleReaction(message.id, "like")} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-900">
                                                <LuThumbsUp size={15} color="gray" />
                                            </button>
                                            <button onClick={() => handleReaction(message.id, "smile")} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-900">
                                                <FaRegSmile size={16} color="gray" />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            <div className="sticky bottom-0 w-full bg-white dark:bg-slate-950 px-4 py-2 border-t dark:border-slate-800">
                <div className="flex gap-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-3 border dark:bg-slate-900 dark:border-slate-700 dark:text-[#d2e5f5] rounded-full focus:outline-none focus:ring-2 focus:ring-[#0FABCA]"
                    />
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="bg-[#0FABCA]/80 text-white min-w-[50px] rounded-full hover:bg-[#0FABCA] flex items-center justify-center disabled:opacity-50"
                    >
                        <LuSend size={20} />
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default ChatRoom;