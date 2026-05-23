import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "react-hot-toast";
import UserProvider from "./Context/User.context.tsx";
import { CartProvider } from "./Context/Cart.context.tsx";
import WishlistProvider from "./Context/Whishlist.context.tsx";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <BrowserRouter>
      <UserProvider>
        <WishlistProvider>
          <CartProvider>
            <App />

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "#333",
                  color: "#fff",
                },
              }}
            />
          </CartProvider>
        </WishlistProvider>
      </UserProvider>
    </BrowserRouter>
    ,
  </HelmetProvider>,
);
