import { AuthContext } from "@/context";
import buycard from "@/assets/images/buycard.png";
import { useEffect, useState, useCallback } from "react";
import { getItem, setItem, removeItem } from "@/lib/LocalStorage";

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  // Load token from localStorage on initial mount
  useEffect(() => {
    const storedToken = getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Function to update token in both localStorage and state
  const login = useCallback((newToken) => {
    setToken(newToken);
    setItem("token", newToken);
  }, []);

  // Function to clear the token from both localStorage and state
  const logout = useCallback(() => {
    setToken(null);
    removeItem("token");
  }, []);

  const reusableCards = {
    title: "2017 FTE 16 Pallet, Tri Zone, Tail gate",
    type: "Refrigerated Trailer",
    image: buycard,
    views: 24,
    mail: 12,
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, reusableCards }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
