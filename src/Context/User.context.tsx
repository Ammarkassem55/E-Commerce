/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { CartContext } from "./Cart.context";
import { WishlistContext } from "./Whishlist.context";

type UserContextType = {
  token: string | null;
  setToken: (token: string | null) => void;
  login: (token: string) => void;
  logout: () => void;
};

export const UserContext = createContext<UserContextType | null>(null);

export default function UserProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );

  const cartContext = useContext(CartContext);
  const wishListContext = useContext(WishlistContext);

  function login(token: string) {
    localStorage.setItem("token", token);
    setToken(token);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    cartContext?.clearCartInfo();
    wishListContext?.clearWishlist();
  }

  return (
    <UserContext.Provider value={{ token, setToken, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
