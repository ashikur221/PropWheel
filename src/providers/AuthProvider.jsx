import { AuthContext } from "@/context";
import buycard from "@/assets/images/buycard.png";
import { useEffect, useState, useCallback } from "react";
import { getItem, setItem, removeItem } from "@/lib/LocalStorage";
import axios from "axios"; // assuming you're using axios

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState(null); // <--- profile state
  const [user, setUserState] = useState(null);
  const [userId,setUserId] =useState(null)

  // Load token from localStorage on initial mount
  useEffect(() => {
    const storedToken = getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Fetch profile data when token is set
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProfile(response?.data?.data);
        setUser(response?.data?.data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
        // Optional: handle logout or show error
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setProfile(null);
    }
  }, [token]);

  const setUser = (newUser) => {

    // console.log(newUser)
    if (newUser) {
      localStorage.setItem("user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("user");
    }
    setUserState(newUser);
  };

  // Login function
  const login = useCallback((userData) => {

    console.log(userData);
    const newToken = userData?.token;
    const user = userData?.data;

    const role = user?.isAdmin
      ? "admin"
      : user?.isSeller
        ? "seller"
        : user?.isBuyer
          ? "buyer"
          : null;

    setToken(newToken);
    setItem("token", newToken);
    setItem('userRole', role);
  }, []);

  // Logout function
  const logout = useCallback(() => {
    setToken(null);
    removeItem("token");
    removeItem("userRole");
    setProfile(null); // clear profile on logout
  }, []);

  const reusableCards = {
    title: "2017 FTE 16 Pallet, Tri Zone, Tail gate",
    type: "Refrigerated Trailer",
    image: buycard,
    views: 24,
    mail: 12,
  };

  return (
    <AuthContext.Provider value={{ token, profile, login, logout, reusableCards, user, setUser ,userId,setUserId}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
