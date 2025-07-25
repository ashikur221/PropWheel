import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuHeart, LuSend, LuThumbsUp, LuChevronLeft } from "react-icons/lu";
import { FaRegSmile } from "react-icons/fa";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { io } from "socket.io-client";
import { useAuth } from "@/hooks/useAuth";
import DummyImage from "@/assets/images/dummy.jpg";

const socket = io("https://fushiontech-mern-express.onrender.com");

const ChatRoom = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const id = pathname.split("/")[2];
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Get the stored userData from localStorage
    const stored = localStorage.getItem("chatUser");
    if (stored) {
      setUserData(JSON.parse(stored));
    }
  }, [chatId]);
  console.log(chatId);

  const {
    data: chatData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["chat-history", id],
    queryFn: async () => {
      const res = await axiosSecure(`/chats/${id}/messages`);
      return res.data;
    },
  });

  const { data: messageRead } = useQuery({
    queryKey: ["messageRead"],
    queryFn: async () => {
      const res = await axiosSecure.put(`/chats/${id}/read`);
      return res.data;
    }
  })

  // console.log(messageRead);

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [reactingTo, setReactingTo] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const currentUserId = user?._id; // Adjust as per your auth

  useEffect(() => {
    // Join the chat room
    socket.emit("join_chat", chatId);

    // Listen for incoming messages
    socket.on("receive_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.emit("leave_chat", chatId);
      socket.off("receive_message");
    };
  }, [chatId]);

  useEffect(() => {
    if (chatData?.data) {
      setMessages(chatData.data);
    }
  }, [chatData]);

  useEffect(() => {
    scrollToBottom();

    if (currentUserId) {
      socket.emit("mark_messages_read", {
        chatId,
        userId: currentUserId,
      });
    }
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };


  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const msg = {
      chatId,
      senderId: currentUserId,
      content: newMessage,
    };

    socket.emit("send_message", msg);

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
      x: message.sender?._id === currentUserId ? 50 : -50,
      scale: 0.8,
    }),
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: { type: "spring", damping: 18, stiffness: 220 },
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.8,
      transition: { duration: 0.2 },
    },
  };

  const reactionVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
  };

  const activeChat = {
    vehicle: {
      make: "Toyota",
      model: "Corolla",
      images: ["https://source.unsplash.com/100x100/?toyota"],
    },
    seller: { name: "Jane Doe", avatar: "https://i.pravatar.cc/40?img=5" },
  };
  console.log(userData)
  return (
    <div className=" bg-white dark:bg-slate-950">
      {/* Header */}
      {chatId && (
        <div className=" flex flex-col h-screen w-full ">
          <div className="sticky top-0 z-10 bg-white dark:bg-slate-950 p-4 border-b dark:border-slate-800 flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <LuChevronLeft
                size={24}
                className="text-gray-600 dark:text-gray-300"
              />
            </button>
            <div className="flex items-center gap-3">
              <img
                src={userData?.avatar || DummyImage}
                alt={userData?.name}
                className="w-10 h-10 rounded-md object-cover"
              />
              <div>
                <h2 className="font-medium dark:text-white">{userData?.name}</h2>
                {/* <p className="text-xs text-gray-500 dark:text-gray-400">
                  {activeChat.seller.name}
                </p> */}
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-2 md:p-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message._id}
                  variants={messageVariants}
                  custom={message}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  className={`mb-4 flex ${message.sender?._id === currentUserId
                    ? "justify-end"
                    : "justify-start"
                    }`}
                >
                  <div className="relative max-w-md flex items-end gap-2">
                    {message.sender?._id !== currentUserId && (
                      <img
                        src={message?.sender?.avatar || DummyImage}
                        alt="avatar"
                        className="w-8 h-8 rounded-full"
                      />
                    )}
                    <div>
                      <div
                        className={`px-4 py-2 rounded-high text-sm text-black dark:text-[#d2e5f5] ${message.sender?._id === currentUserId
                          ? "bg-blue-50 dark:bg-blue-900/90 rounded-br-none"
                          : "bg-gray-50 dark:bg-slate-800 rounded-bl-none"
                          }`}
                      >
                        {message.content}
                      </div>
                      <div
                        className={`text-xs mt-1 ${message.sender?._id === currentUserId
                          ? "text-right"
                          : "text-left"
                          } text-gray-500 dark:text-[#abc2d3]/80`}
                      >
                        {new Date(message.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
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
      )}
    </div>
  );
};

export default ChatRoom;
