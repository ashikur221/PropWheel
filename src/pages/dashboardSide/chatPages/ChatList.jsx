// components/ChatList.js
import { useContext, useEffect } from 'react';

import { Link } from 'react-router-dom';
import { LuMessagesSquare } from 'react-icons/lu';
import { ChatContext } from '@/context/ChatContext';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '@/hooks/useAxiosSecure';

const ChatList = () => {
    const axiosSecure = useAxiosSecure();
    const { data, isLoading, isError } = useQuery({
        queryKey: ['chats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/chats');
            return res.data;
        },
    });


    console.log("chat data", data);

    const dummyChats = [
        {
            _id: "chat1",
            vehicle: {
                make: "Toyota",
                model: "Corolla",
                images: ["https://source.unsplash.com/100x100/?toyota"],
            },
            lastMessage: {
                text: "Is this vehicle still available?",
            },
            updatedAt: new Date().toISOString(),
            unreadCount: 2,
        },
        {
            _id: "chat2",
            vehicle: {
                make: "Tesla",
                model: "Model 3",
                images: ["https://source.unsplash.com/100x100/?tesla"],
            },
            lastMessage: {
                text: "Can I get a test drive?",
            },
            updatedAt: new Date().toISOString(),
            unreadCount: 0,
        },
    ];

    const chats =  dummyChats ;

    return (
        <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-r dark:border-slate-800 h-screen overflow-y-auto">
            <div className="p-4 border-b dark:border-slate-800">
                <h2 className="text-xl font-semibold dark:text-white">Messages</h2>
            </div>

            {chats.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64">
                    <LuMessagesSquare size={48} className="text-gray-400 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No messages yet</p>
                </div>
            ) : (
                <div className="divide-y dark:divide-slate-800">
                    {chats.map(chat => (
                        <Link
                            key={chat._id}
                            to={`/chat/${chat._id}`}
                            className="block p-4 hover:bg-gray-50 dark:hover:bg-slate-800"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src={chat.vehicle?.images?.[0] || 'https://via.placeholder.com/50'}
                                    alt={chat.vehicle?.make}
                                    className="w-12 h-12 rounded-md object-cover"
                                />
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-medium truncate dark:text-white">
                                            {chat.vehicle?.make} {chat.vehicle?.model}
                                        </h3>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                            {new Date(chat.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                        {chat.lastMessage?.text || 'No messages yet'}
                                    </p>
                                </div>
                                {chat.unreadCount > 0 && (
                                    <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        {chat.unreadCount}
                                    </span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};


export default ChatList;