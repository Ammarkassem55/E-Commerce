import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { WishlistContext } from "../../Context/Whishlist.context";
import type { Product } from "../../components/types/product";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Wishlist() {
  const wishlistContext = useContext(WishlistContext);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    wishlistContext?.getWishlist();
  }, [wishlistContext]);

  useEffect(() => {
    if (!wishlistContext?.wishlist.length) return;

    const getProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/products",
        );

        const allProducts: Product[] = data.data;

        const filtered = allProducts.filter((product) =>
          wishlistContext.wishlist.includes(product._id),
        );

        setProducts(filtered);
      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, [wishlistContext?.wishlist]);

  if (!wishlistContext) return null;

  return (
    <>
      <Helmet>
        <title>Wishlist | E-Commerce</title>

        <meta property="og:title" content="Wishlist" />
        <meta
          property="og:description"
          content="Your favorite saved products"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="p-5">
        <h1 className="text-2xl font-bold mb-5">Wishlist</h1>

        {products.length === 0 ? (
          <p>No items in wishlist</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white shadow-md rounded-xl overflow-hidden"
              >
                <img
                  src={product.imageCover}
                  className="w-full h-52 object-contain p-4"
                />

                <div className="p-4">
                  <h3 className="font-semibold line-clamp-1">
                    {product.title}
                  </h3>

                  <p className="text-green-600 font-bold mt-2">
                    ${product.price}
                  </p>

                  <Link
                    to={`/products/${product._id}`}
                    className="block mt-3 text-center bg-green-600 text-white py-2 rounded-lg"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
