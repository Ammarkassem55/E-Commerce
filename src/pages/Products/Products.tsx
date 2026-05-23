import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../components/types/product";
import Loading from "../../components/Loading/Loading";
import axios from "axios";
import toast from "react-hot-toast";
import {
  faCartShopping,
  faHeart,
  faEye,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CartContext } from "../../Context/Cart.context";
import { WishlistContext } from "../../Context/Whishlist.context";
import { Helmet } from "react-helmet-async";

export default function Products() {
  const cartContext = useContext(CartContext);
  const whishListContext = useContext(WishlistContext);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/products",
        );
        setProducts(data.data);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    getProducts();

    cartContext?.getCartProducts?.();
  }, [cartContext]);

  if (!cartContext) return null;
  if (!whishListContext) return null;
  if (loading) return <Loading />;

  const {
    addProductToCart,
    cartInfo,
    updateProductCount,
    removeProductFromCart,
  } = cartContext;

  const { wishlist, addToWishlist, removeFromWishlist } = whishListContext;

  const getQuantity = (id: string) =>
    cartInfo?.products?.find((item) => item.product._id === id)?.count;

  const handleAddToCart = async (id: string) => {
    await addProductToCart(id);
  };

  const handleIncrease = async (id: string, current: number) => {
    await updateProductCount(id, current + 1);
  };

  const handleDecrease = async (id: string, current: number) => {
    if (current === 1) {
      await removeProductFromCart(id);
      return;
    }
    await updateProductCount(id, current - 1);
  };

  return (
    <>
      <Helmet>
        <title>Products | E-Commerce</title>

        <meta property="og:title" content="Products | E-Commerce" />
        <meta
          property="og:description"
          content="Browse all products in our store"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="py-10 p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const quantity = getQuantity(product._id);

            return (
              <div
                key={product._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition"
              >
                <div className="relative group bg-gray-50">
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="w-full h-52 object-contain p-4"
                  />

                  <div className="absolute top-3 right-3 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() =>
                        wishlist.includes(product._id)
                          ? removeFromWishlist(product._id)
                          : addToWishlist(product._id)
                      }
                      className="transition-heart bg-white w-10 h-10 rounded-full shadow-md hover:bg-green-600 hover:text-white transition flex items-center justify-center cursor-pointer"
                    >
                      <FontAwesomeIcon
                        icon={faHeart}
                        className={
                          wishlist.includes(product._id)
                            ? "text-red-500"
                            : "text-gray-400"
                        }
                      />
                    </button>

                    <Link
                      to={`/products/${product._id}`}
                      className="bg-white w-10 h-10 rounded-full shadow-md hover:bg-green-600 hover:text-white flex items-center justify-center"
                    >
                      <FontAwesomeIcon icon={faEye} />
                    </Link>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-green-600 text-sm font-medium">
                    {product.category.name}
                  </p>

                  <h3 className="font-semibold text-lg mt-2 line-clamp-1">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-between mt-4">
                    <span className="font-bold text-xl">${product.price}</span>

                    <div className="flex items-center gap-1 text-yellow-500">
                      <FontAwesomeIcon icon={faStar} />
                      <span>{product.ratingsAverage}</span>
                    </div>
                  </div>

                  {quantity ? (
                    <div className="flex items-center justify-between mt-5 bg-green-600 text-white rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleDecrease(product._id, quantity)}
                        className="px-4 py-3 hover:bg-green-500 cursor-pointer"
                      >
                        -
                      </button>

                      <span className="font-semibold">{quantity}</span>

                      <button
                        onClick={() => handleIncrease(product._id, quantity)}
                        className="px-4 py-3 hover:bg-green-500 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(product._id)}
                      className="w-full mt-5 bg-green-600 hover:bg-green-500 text-white py-3 rounded-lg font-semibold cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faCartShopping} className="mr-2" />
                      Add To Cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
