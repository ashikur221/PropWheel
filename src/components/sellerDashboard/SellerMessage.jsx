import { imageProvider } from "@/imageProvider/ImageProvider";
import { Camera, ChevronLeft } from "lucide-react";
import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SellerMessage = () => {
  const [activeChat, setActiveChat] = useState(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample data structure
  const chats = [
    {
      id: 1,
      name: "John Smith",
      avatar: imageProvider.man1,
      lastMessage: "If the super sale starts",
      time: "7 min",
      status: "Online",
      messages: [
        {
          id: 1,
          text: "We should catch up soon!",
          sender: "them",
          time: "14:37",
          date: "12 Dec 2024",
        },
        {
          id: 2,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
          sender: "them",
          time: "14:38",
          date: "12 Dec 2024",
        },
        {
          id: 3,
          text: "We should catch up soon!",
          sender: "me",
          time: "14:40",
          date: "Today",
        },
        {
          id: 4,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
          sender: "me",
          time: "14:41",
          date: "Today",
        },
      ],
    },
    {
      id: 2,
      name: "Rida Anam",
      avatar: imageProvider.women,
      lastMessage: "About the product details",
      time: "15 min",
      status: "Active 30 minutes ago",
      messages: [
        {
          id: 1,
          text: "Hello there!",
          sender: "them",
          time: "10:15",
          date: "11 Dec 2024",
        },
      ],
    },
    {
      id: 1,
      name: "John Smith",
      avatar: imageProvider.man1,
      lastMessage: "If the super sale starts",
      time: "7 min",
      status: "Online",
      messages: [
        {
          id: 1,
          text: "We should catch up soon!",
          sender: "them",
          time: "14:37",
          date: "12 Dec 2024",
        },
        {
          id: 2,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
          sender: "them",
          time: "14:38",
          date: "12 Dec 2024",
        },
        {
          id: 3,
          text: "We should catch up soon!",
          sender: "me",
          time: "14:40",
          date: "Today",
        },
        {
          id: 4,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
          sender: "me",
          time: "14:41",
          date: "Today",
        },
      ],
    },
    {
      id: 2,
      name: "Rida Anam",
      avatar: imageProvider.women,
      lastMessage: "About the product details",
      time: "15 min",
      status: "Active 30 minutes ago",
      messages: [
        {
          id: 1,
          text: "Hello there!",
          sender: "them",
          time: "10:15",
          date: "11 Dec 2024",
        },
      ],
    },

    {
      id: 1,
      name: "John Smith",
      avatar: imageProvider.man1,
      lastMessage: "If the super sale starts",
      time: "7 min",
      status: "Online",
      messages: [
        {
          id: 1,
          text: "We should catch up soon!",
          sender: "them",
          time: "14:37",
          date: "12 Dec 2024",
        },
        {
          id: 2,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
          sender: "them",
          time: "14:38",
          date: "12 Dec 2024",
        },
        {
          id: 3,
          text: "We should catch up soon!",
          sender: "me",
          time: "14:40",
          date: "Today",
        },
        {
          id: 4,
          text: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
          sender: "me",
          time: "14:41",
          date: "Today",
        },
      ],
    },
    {
      id: 2,
      name: "Rida Anam",
      avatar: imageProvider.women,
      lastMessage: "About the product details",
      time: "15 min",
      status: "Active 30 minutes ago",
      messages: [
        {
          id: 1,
          text: "Hello there!",
          sender: "them",
          time: "10:15",
          date: "11 Dec 2024",
        },
      ],
    },
    // Add more chats as needed
  ];

  // Filter chats based on search term
  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle sending a new message
  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeChat) return;

    const updatedChats = chats.map((chat) => {
      if (chat.id === activeChat.id) {
        return {
          ...chat,
          lastMessage: messageInput,
          time: "Just now",
          messages: [
            ...chat.messages,
            {
              id: chat.messages.length + 1,
              text: messageInput,
              sender: "me",
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
              date: "Today",
            },
          ],
        };
      }
      return chat;
    });

    // In a real app, you would update state or send to backend here
    setMessageInput("");
  };

  // Set active chat
  const handleChatSelect = (chat) => {
    setActiveChat(chat);
  };

  // Group messages by date
  const groupMessagesByDate = (messages) => {
    return messages.reduce((groups, message) => {
      const date = message.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
      return groups;
    }, {});
  };

  return (
    <div className="bg-[#F9F9F9] rounded-lg p-5 my-4 min-h-[915px] flex flex-col lg:flex-row gap-4">
      {/* Chat List */}
      <div
        className={`w-full lg:w-2/5 bg-white rounded-lg p-4 ${
          activeChat ? "hidden lg:block" : "block"
        }`}
      >
        <div className="relative w-full mb-4">
          <FaSearch
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#FFF] pl-10 pr-4 py-3 font-light rounded-[12px] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatSelect(chat)}
              className={`flex justify-between items-center p-3 rounded-lg cursor-pointer transition-all ${
                activeChat?.id === chat.id ? "bg-[#F2F8FF]" : "hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm font-medium">{chat.name}</h3>
                  <p className="text-xs text-gray-500 truncate max-w-[150px]">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{chat.time}</p>
                {activeChat?.id === chat.id && (
                  <img
                    className="ml-auto mt-1"
                    src={imageProvider.star}
                    alt="star"
                    width={12}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div
        className={`flex-1 bg-[#F2FAFF] rounded-lg flex flex-col ${
          !activeChat ? "hidden lg:flex" : "flex"
        }`}
      >
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center gap-3 bg-white rounded-t-lg">
              <button className="lg:hidden" onClick={() => setActiveChat(null)}>
                <ChevronLeft size={18} className="text-[#5A5C5F]" />
              </button>
              <img
                src={activeChat.avatar}
                alt={activeChat.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{activeChat.name}</p>
                <p className="text-xs text-gray-500">{activeChat.status}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {Object.entries(groupMessagesByDate(activeChat.messages)).map(
                ([date, messages]) => (
                  <React.Fragment key={date}>
                    <div className="flex justify-center">
                      <span className="text-xs text-gray-400 bg-[#F2FAFF] px-2 py-1 rounded-full">
                        {date}
                      </span>
                    </div>

                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === "me"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`flex max-w-[80%] ${
                            message.sender === "me" ? "flex-row-reverse" : ""
                          }`}
                        >
                          {message.sender !== "me" && (
                            <img
                              src={activeChat.avatar}
                              alt={activeChat.name}
                              className="w-8 h-8 rounded-full object-cover mt-1"
                            />
                          )}
                          <div
                            className={`mx-2 ${
                              message.sender === "me" ? "text-right" : ""
                            }`}
                          >
                            <div
                              className={`rounded-lg p-3 ${
                                message.sender === "me"
                                  ? "bg-Primary text-white"
                                  : "bg-white text-gray-800"
                              }`}
                            >
                              <p className="text-sm font-light">
                                {message.text}
                              </p>
                            </div>
                            <span className="text-xs text-gray-500 mt-1 block">
                              {message.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </React.Fragment>
                )
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t bg-white rounded-b-lg">
              <div className="flex items-center gap-2">
                <button className="text-[#5A5C5F]">
                  <Camera size={18} />
                </button>
                <button className="text-[#5A5C5F]">
                  <img src={imageProvider.link} alt="Attach" width={18} />
                </button>
                <div className="flex-1 flex items-center bg-white border border-[#FEAA65] rounded-3xl px-4 py-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Write your message"
                    className="flex-1 text-sm bg-transparent focus:outline-none"
                  />
                  <span className="ml-2 cursor-pointer">😊</span>
                </div>
                <button onClick={handleSendMessage} className="text-[#5A5C5F]">
                  <img src={imageProvider.send} alt="Send" width={22} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center p-6">
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Select a chat to start messaging
              </h3>
              <p className="text-gray-500">
                Choose from your existing conversations or start a new one
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerMessage;
