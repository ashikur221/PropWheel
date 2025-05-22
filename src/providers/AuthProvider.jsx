import { AuthContext } from "@/context";
import buycard from "@/assets/images/buycard.png";

const AuthProvider = ({ children }) => {
  const reusableCards = {
    title: "2017 FTE 16 Pallet, Tri Zone, Tail gate",
    type: "Refrigerated Trailer",
    image: buycard,
    views: 24,
    mail: 12,
  };
  return (
    <AuthContext.Provider value={{ reusableCards }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
