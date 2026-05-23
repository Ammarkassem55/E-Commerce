import { useContext, useEffect } from "react";
import { CartContext } from "../../Context/Cart.context";
import { UserContext } from "../../Context/User.context";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Cart() {
  const cartContext = useContext(CartContext);
  const userContext = useContext(UserContext);

  const {
    cartInfo,
    getCartProducts,
    removeProductFromCart,
    updateProductCount,
    clearCart,
  } = cartContext || {};

  useEffect(() => {
    if (!userContext?.token) return;
    getCartProducts?.();
  }, [userContext?.token, getCartProducts]);

  if (!cartContext) return null;

  if (!userContext?.token)
    return (
      <p className="p-6 text-center text-lg">Please login to view your cart.</p>
    );

  return (
    <>
      <Helmet>
        <title>Cart | E-Commerce</title>

        <meta property="og:title" content="Your Cart" />
        <meta
          property="og:description"
          content="Review your selected products"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6 text-green-700">
          Shopping Cart
        </h1>

        {!cartInfo?.products?.length ? (
          <div className="flex justify-between items-center">
            <p className="text-center text-gray-500">
              {" "}
              Oops!Your cart is empty. Start shopping now by clicking the button
              below and find somethimg you love!
            </p>
            <Link
              to="/"
              className="text-white font-semibold bg-green-700 hover:bg-green-600 py-3 px-3 rounded-lg transition duration-300 "
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartInfo.products.map((item) => (
                <div
                  key={item.product._id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white shadow-md rounded-xl p-4 gap-4 hover:scale-105 transition duration-300 cursor-pointer"
                >
                  <Link
                    to={`/products/${item.product._id}`}
                    className="flex items-center gap-4"
                  >
                    <img
                      src={item.product.imageCover}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div>
                      <h2 className="font-semibold hover:text-green-600 transition">
                        {item.product.title}
                      </h2>

                      <p className="text-green-600 font-bold">
                        ${(item.price * item.count).toFixed(2)}
                      </p>
                    </div>
                  </Link>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <button
                      onClick={() =>
                        updateProductCount?.(item.product._id, item.count - 1)
                      }
                      className="px-3 py-1 bg-green-700 rounded hover:bg-green-600 text-white cursor-pointer"
                    >
                      -
                    </button>

                    <span className="font-semibold">{item.count}</span>

                    <button
                      onClick={() =>
                        updateProductCount?.(item.product._id, item.count + 1)
                      }
                      className="px-3 py-1 bg-green-700 rounded hover:bg-green-600 text-white cursor-pointer"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeProductFromCart?.(item.product._id)}
                      className="ml-3 px-5 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg cursor-pointer transition duration-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between bg-green-50 p-4 rounded-xl">
              <h2 className="text-xl font-bold">
                Total:{" "}
                <span className="text-green-700">
                  ${cartInfo.totalCartPrice}
                </span>
              </h2>

              <button
                onClick={() => clearCart?.()}
                className="bg-red-700 hover:bg-red-600 text-white px-5 py-2 rounded-lg cursor-pointer transition duration-300"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
