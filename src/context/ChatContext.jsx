// contexts/ChatContext.js
import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import useAxiosSecure from '@/hooks/useAxiosSecure';
import { AuthContext } from '@/context';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const { token, logout } = useContext(AuthContext);
    const axiosSecure = useAxiosSecure();

    const [chats, setChats] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Enhanced API call handler with auth retry logic
    const makeAuthorizedCall = useCallback(async (apiCall) => {
        try {
            setLoading(true);
            setError(null);
            return await apiCall();
        } catch (err) {
            // Handle 401 Unauthorized errors
            if (err.response?.status === 401) {
                logout();
                throw new Error('Session expired. Please login again.');
            }

            const errorMsg = err.response?.data?.message ||
                err.message ||
                'Request failed';
            setError(errorMsg);
            throw new Error(errorMsg);
        } finally {
            setLoading(false);
        }
    }, [logout]);

    // Fetch user's chats
    const fetchChats = useCallback(async () => {
        return makeAuthorizedCall(async () => {
            const response = await axiosSecure.get('/chats');
            console.log("from chat context",response?.data);
            setChats(response?.data?.data);
            return response.data;
        });
    }, [axiosSecure, makeAuthorizedCall]);

    // Create or get a chat for a vehicle
    const createOrGetChat = useCallback(async (vehicleId) => {
        return makeAuthorizedCall(async () => {
            const response = await axiosSecure.post('/chats', { vehicleId });

            // Update local state
            setChats(prev => {
                const existingChat = prev.find(c => c._id === response.data._id);
                return existingChat ? prev : [response.data, ...prev];
            });

            setActiveChat(response.data);
            return response.data;
        });
    }, [axiosSecure, makeAuthorizedCall]);

    // Fetch messages for a chat
    const fetchMessages = useCallback(async (chatId) => {
        return makeAuthorizedCall(async () => {
            const response = await axiosSecure.get(`/chats/${chatId}/messages`);
            setMessages(response.data);
            return response.data;
        });
    }, [axiosSecure, makeAuthorizedCall]);

    // Mark messages as read
    const markMessagesAsRead = useCallback(async (chatId) => {
        try {
            await axiosSecure.put(`/chats/${chatId}/read`);
            setChats(prev => prev.map(chat =>
                chat._id === chatId ? { ...chat, unreadCount: 0 } : chat
            ));
        } catch (err) {
            console.error('Failed to mark messages as read', err);
            throw err;
        }
    }, [axiosSecure]);

    // Send a message
    const sendMessage = useCallback(async (chatId, messageText) => {
        return makeAuthorizedCall(async () => {
            // Optimistic update
            const tempId = Date.now().toString();
            const newMessage = {
                _id: tempId,
                text: messageText,
                sender: 'me',
                createdAt: new Date().toISOString(),
                isOptimistic: true
            };

            setMessages(prev => [...prev, newMessage]);

            try {
                const response = await axiosSecure.post(`/chats/${chatId}/messages`, {
                    text: messageText
                });

                // Replace optimistic message with real one
                setMessages(prev => prev.map(m =>
                    m._id === tempId ? response.data : m
                ));

                return response.data;
            } catch (err) {
                // Rollback optimistic update
                setMessages(prev => prev.filter(m => m._id !== tempId));
                throw err;
            }
        });
    }, [axiosSecure, makeAuthorizedCall]);

    // Fetch notifications
    const fetchNotifications = useCallback(async () => {
        return makeAuthorizedCall(async () => {
            const response = await axiosSecure.get('/chats/notifications');
            setNotifications(response.data);
            return response.data;
        });
    }, [axiosSecure, makeAuthorizedCall]);

    // Mark notification as read
    const markNotificationAsRead = useCallback(async (notificationId) => {
        try {
            await axiosSecure.put(`/chats/notifications/${notificationId}/read`);
            setNotifications(prev => prev.filter(n => n._id !== notificationId));
        } catch (err) {
            console.error('Failed to mark notification as read', err);
            throw err;
        }
    }, [axiosSecure]);

    // Initial data fetch when token changes
    useEffect(() => {
        if (token) {
            fetchChats().catch(console.error);
            fetchNotifications().catch(console.error);

            // Set up periodic refresh (every 5 minutes)
            const interval = setInterval(() => {
                fetchChats().catch(console.error);
            }, 300000);

            return () => clearInterval(interval);
        } else {
            // Clear chat data when logged out
            setChats([]);
            setMessages([]);
            setNotifications([]);
            setActiveChat(null);
        }
    }, [token, fetchChats, fetchNotifications]);

    return (
        <ChatContext.Provider value={{
            chats,
            activeChat,
            messages,
            notifications,
            loading,
            error,
            createOrGetChat,
            fetchMessages,
            sendMessage,
            markMessagesAsRead,
            markNotificationAsRead,
            setActiveChat,
            refetchChats: fetchChats,
            refetchNotifications: fetchNotifications
        }}>
            {children}
        </ChatContext.Provider>
    );
};