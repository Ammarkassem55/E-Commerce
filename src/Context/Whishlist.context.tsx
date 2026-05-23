/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type ReactNode } from "react";
import axios from "axios";
import toast from "react-hot-toast";

type WishlistItem = {
  _id: string;
};

type WishlistContextType = {
  wishlist: string[];
  getWishlist: () => Promise<void>;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  clearWishlist: () => void;
};

export const WishlistContext = createContext<WishlistContextType | null>(null);

export default function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlist, setWishlist] = useState<string[]>([]);

  const getToken = () => localStorage.getItem("token");

  const getWishlist = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { headers: { token } },
      );

      setWishlist(data.data.map((item: WishlistItem) => item._id));
    } catch (error) {
      console.log(error);
    }
  };

  const addToWishlist = async (productId: string) => {
    const token = getToken();
    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: { token } },
      );

      if (data.status === "success") {
        toast.success("Added to wishlist");
        setWishlist((prev) => [...prev, productId]);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to add");
    }
  };

  const removeFromWishlist = async (productId: string) => {
    const token = getToken();
    if (!token) return;

    try {
      await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
        { headers: { token } },
      );

      setWishlist((prev) => prev.filter((id) => id !== productId));
      toast.success("Removed from wishlist");
    } catch (error) {
      console.log(error);
      toast.error("Failed to remove");
    }
  };
  function clearWishlist() {
    setWishlist([]);
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        getWishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
