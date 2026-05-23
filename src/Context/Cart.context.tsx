/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback, type ReactNode } from "react";
import axios from "axios";
import toast from "react-hot-toast";

type CartProduct = {
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
};

type CartInfo = {
  products: CartProduct[];
  totalCartPrice: number;
};

type CartContextType = {
  cartInfo: CartInfo | null;
  getCartProducts: () => Promise<void>;
  addProductToCart: (productId: string) => Promise<void>;
  removeProductFromCart: (productId: string) => Promise<void>;
  updateProductCount: (productId: string, count: number) => Promise<void>;
  clearCart: () => Promise<void>;
  clearCartInfo: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartInfo, setCartInfo] = useState<CartInfo | null>(null);

  const token = localStorage.getItem("token");

  const getCartProducts = useCallback(async () => {
    if (!token) return;

    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          headers: { token },
        },
      );

      setCartInfo(data.data);
    } catch (err) {
      console.log(err);
    }
  }, [token]);

  const addProductToCart = async (productId: string) => {
    if (!token) {
      toast.error("Login first");
      return;
    }

    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token } },
      );

      if (data.status === "success") {
        toast.success("Added to cart");
        await getCartProducts();
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to add");
    }
  };

  const removeProductFromCart = async (productId: string) => {
    if (!token) return;

    try {
      const { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { headers: { token } },
      );

      setCartInfo(data.data);
      toast.success("Removed");
    } catch (err) {
      console.log(err);
    }
  };

  const updateProductCount = async (productId: string, count: number) => {
    if (!token) return;

    try {
      const { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count },
        { headers: { token } },
      );

      setCartInfo(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const clearCart = async () => {
    if (!token) return;

    try {
      await axios.delete("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token },
      });

      setCartInfo(null);
      toast.success("Cart cleared");
    } catch (err) {
      console.log(err);
    }
  };

  function clearCartInfo() {
    setCartInfo(null);
  }

  return (
    <CartContext.Provider
      value={{
        cartInfo,
        getCartProducts,
        addProductToCart,
        removeProductFromCart,
        updateProductCount,
        clearCart,
        clearCartInfo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
