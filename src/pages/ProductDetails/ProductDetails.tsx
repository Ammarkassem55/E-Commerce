import type { Product } from "../../components/types/product";
import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Loading from "../../components/Loading/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CartContext } from "../../Context/Cart.context";
import { WishlistContext } from "../../Context/Whishlist.context";
import { Helmet } from "react-helmet-async";
import {
  faStar,
  faHeart,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";

export default function ProductDetails() {
  const { id } = useParams();

  const cartContext = useContext(CartContext);
  const wishlistContext = useContext(WishlistContext);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  const addProductToCart = cartContext?.addProductToCart;
  const updateProductCount = cartContext?.updateProductCount;
  const cartInfo = cartContext?.cartInfo;
  const cartItem = cartInfo?.products?.find(
    (item) => item.product._id === product?._id,
  );
  const quantity = cartItem?.count;

  const wishlist = wishlistContext?.wishlist ?? [];
  const addToWishlist = wishlistContext?.addToWishlist;
  const removeFromWishlist = wishlistContext?.removeFromWishlist;

  useEffect(() => {
    wishlistContext?.getWishlist();
  }, [wishlistContext]);

  useEffect(() => {
    const getProductDetails = async () => {
      try {
        const { data } = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products/${id}`,
        );

        const currentProduct = data.data;
        setProduct(currentProduct);
        setMainImage(currentProduct.imageCover);
        window.scrollTo({ top: 0, behavior: "smooth" });

        const related = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/products",
        );

        const filtered = related.data.data.filter(
          (item: Product) =>
            item.category.name === currentProduct.category.name &&
            item._id !== currentProduct._id,
        );

        setRelatedProducts(filtered);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch product details");
      } finally {
        setLoading(false);
      }
    };

    getProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    await addProductToCart?.(product._id);
  };

  const increase = async () => {
    if (!product || !quantity) return;
    await updateProductCount?.(product._id, quantity + 1);
  };

  const decrease = async () => {
    if (!product || !quantity) return;
    if (quantity === 1) {
      await cartContext?.removeProductFromCart(product._id);
      return;
    }
    await updateProductCount?.(product._id, quantity - 1);
  };

  if (loading) return <Loading />;

  return (
    <>
      <Helmet>
        <title>{product?.title || "Product Details"} | E-Commerce</title>

        <meta property="og:title" content={product?.title} />
        <meta property="og:description" content={product?.description} />
        <meta property="og:image" content={product?.imageCover} />
        <meta property="og:type" content="product" />
      </Helmet>
      <section className="py-16 px-4 bg-gray-50 min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl shadow-lg p-8 bg-gray-50">
            <img
              src={mainImage}
              alt={product?.title}
              className="w-full h-125 object-contain rounded-2xl hover:scale-105 transition duration-300"
            />

            <div className="flex gap-4 mt-6 overflow-x-auto">
              {product?.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  onClick={() => setMainImage(image)}
                  className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 hover:scale-105 transition duration-300 ${
                    mainImage === image
                      ? "border-green-600"
                      : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
            <p className="text-green-600 font-medium mb-3">
              {product?.category.name}
            </p>

            <h2 className="text-4xl font-bold">{product?.title}</h2>

            <p className="text-gray-600 mt-5">{product?.description}</p>

            <div className="flex items-center justify-between mt-8">
              <span className="text-3xl font-bold">${product?.price}</span>

              <div className="flex items-center gap-2 text-yellow-500">
                <FontAwesomeIcon icon={faStar} />
                <span>{product?.ratingsAverage}</span>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              {quantity ? (
                <div className="flex items-center justify-between bg-green-600 text-white rounded-xl overflow-hidden w-full">
                  <button
                    onClick={decrease}
                    className="px-5 py-4 hover:bg-green-500 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-bold">{quantity}</span>
                  <button
                    onClick={increase}
                    className="px-5 py-4 hover:bg-green-500 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="bg-green-600 hover:bg-green-500 text-white flex-1 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faCartShopping} />
                  Add To Cart
                </button>
              )}

              <button
                onClick={() => {
                  if (!product) return;
                  if (wishlist.includes(product._id)) {
                    removeFromWishlist?.(product._id);
                  } else {
                    addToWishlist?.(product._id);
                  }
                }}
                className="bg-white w-10 h-10 rounded-full shadow-md hover:bg-green-600 hover:text-white transition flex items-center justify-center cursor-pointer"
              >
                <FontAwesomeIcon
                  icon={faHeart}
                  className={
                    product && wishlist.includes(product._id)
                      ? "text-red-500"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <h2 className="text-3xl font-bold mb-10">Related Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {relatedProducts.slice(0, 4).map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <img
                src={item.imageCover}
                className="w-full h-52 object-contain p-4"
              />

              <div className="p-4">
                <p className="text-green-600 text-sm">{item.category.name}</p>
                <h3 className="font-semibold">{item.title}</h3>

                <div className="flex justify-between mt-3">
                  <span className="font-semibold">${item.price}</span>
                  <div className="flex items-center gap-2 text-yellow-500">
                    <FontAwesomeIcon icon={faStar} />
                    <span>{item.ratingsAverage}</span>
                  </div>
                </div>

                <Link
                  to={`/products/${item._id}`}
                  className="text-white mt-3 block py-3 px-5 bg-green-700 hover:bg-green-600 rounded-lg"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
