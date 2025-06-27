// components/ChatList.js
import { useLocation, useParams } from "react-router-dom";
import { LuMessagesSquare } from "react-icons/lu";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { Link } from "react-router-dom";

const ChatList = () => {
  const { pathname } = useLocation();
  const id = pathname.split("/")[2];
  const axiosSecure = useAxiosSecure();
  const userRole = JSON.parse(localStorage.getItem("userRole"));
  console.log(userRole);
  console.log(id);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["chats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/chats");
      return res.data;
    },
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-r dark:border-slate-800 h-screen overflow-y-auto">
        <div className="p-4 border-b dark:border-slate-800">
          <h2 className="text-xl font-semibold dark:text-white">Messages</h2>
        </div>
        <div className="p-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse flex items-center gap-3 mb-4">
              <div className="bg-gray-200 dark:bg-slate-700 rounded-md w-12 h-12"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-r dark:border-slate-800 h-screen overflow-y-auto">
        <div className="p-4 border-b dark:border-slate-800">
          <h2 className="text-xl font-semibold dark:text-white">Messages</h2>
        </div>
        <div className="flex flex-col items-center justify-center h-64">
          <p className="text-red-500 dark:text-red-400">
            Error loading messages
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-r dark:border-slate-800 h-screen overflow-y-auto">
      <div className="p-4 border-b dark:border-slate-800">
        <h2 className="text-xl font-semibold dark:text-white">Messages</h2>
      </div>

      {data?.data?.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64">
          <LuMessagesSquare size={48} className="text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No messages yet</p>
        </div>
      ) : (
        <div className="divide-y dark:divide-slate-800">
          {data?.data?.map((chat) => {
            return (
              <Link
                key={chat._id}
                to={`/messages/${chat?._id}`}
                className={`block p-4  transition-colors ${
                  chat?._id === id ? "bg-gray-300 dark:bg-slate-700" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* <img
                    src={
                      chat.vehicle?.images?.[0] ||
                      "https://via.placeholder.com/50"
                    }
                    alt={chat.vehicle?.make}
                    className="w-12 h-12 rounded-md object-cover"
                  /> */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-medium truncate dark:text-white">
                        {/* {chat.vehicle?.title} {chat.vehicle?.model} */}
                        {userRole == "admin" || userRole == "seller"
                          ? `${chat?.buyer?.name}(${chat?.vehicle?.title})`
                          : `${chat?.seller?.name}(${chat?.vehicle?.title})`}
                      </h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(chat.updatedAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {chat.lastMessage?.text || "No messages yet"}
                    </p>
                  </div>
                  {chat.unreadCount > 0 && (
                    <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ChatList;
