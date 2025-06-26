// components/ChatLayout.js
import { useState, useEffect } from "react";
import ChatList from "./ChatList";
import ChatRoom from "./ChatRoom";
import { useLocation, useParams } from "react-router-dom";

const ChatLayout = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showList, setShowList] = useState(true);
  const { pathname } = useLocation();
  const id = pathname.split("/")[2];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Initial check
    checkMobile();

    // Add event listener
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950">
      {(!isMobile || showList) && (
        <div
          className={`${
            isMobile ? "absolute inset-0 z-20" : "w-96"
          } bg-white dark:bg-slate-900`}
        >
          <ChatList
            onSelectChat={() => isMobile && setShowList(false)}
            id={id}
          />
        </div>
      )}

      {(!isMobile || !showList) && (
        <div className="flex-1 relative">
          <ChatRoom onBack={() => setShowList(true)} />
        </div>
      )}
    </div>
  );
};

export default ChatLayout;
