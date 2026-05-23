import type { Category } from "../types/category";
import axios from "axios";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Loading from "../Loading/Loading";

import "swiper/css";
import toast from "react-hot-toast";
export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getCategories = async () => {
      try {
        const options = {
          url: "https://ecommerce.routemisr.com/api/v1/categories",
          method: "GET",
        };
        const { data } = await axios(options);
        setCategories(data.data);
      } catch (error) {
        toast.error("Error fetching categories");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getCategories();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="mt-16">
      <h3 className="text-2xl md:text-3xl text-gray-500 font-bold mb-6 p-5">
        Shop Popular Categories
      </h3>
      <Swiper
        loop={true}
        slidesPerView={1.3}
        spaceBetween={15}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        modules={[Autoplay]}
      >
        {categories.map((category) => (
          <SwiperSlide key={category._id}>
            <div className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition duration-300 p-5">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-28 md:h-32 object-contain bg-gray-50 p-2"
              />

              <div className="p-2 md:p-3">
                <h4 className="font-semibold text-xs md:text-sm text-center">
                  {category.name}
                </h4>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
