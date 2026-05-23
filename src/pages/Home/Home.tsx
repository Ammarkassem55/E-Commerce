import { Link } from "react-router-dom";
import hero from "../../assets/images/slider-image-1.jpeg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import herotwo from "../../assets/images/slider-image-2.jpeg";
import herothree from "../../assets/images/slider-image-3.jpeg";
import Categories from "../../components/Categories/Categories";

import { Helmet } from "react-helmet-async";
export default function Home() {
  return (
    <>
      <Helmet>
        <title>Home | E-Commerce</title>

        <meta property="og:title" content="Home | E-Commerce" />
        <meta
          property="og:description"
          content="Welcome to our online shopping store"
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="min-h-[80vh] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="p-5">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Discover The Best Products For You
            </h1>
            <p className="text-gray-600 mt-6 text-lg leading-8">
              Shop the latest trends at unbeatable prices and get the best
              deals!
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                to="/products"
                className="bg-green-700 text-white px-6 py-3  rounded-md text-lg font-medium hover:bg-green-600 transition duration-300"
              >
                Shop Now
              </Link>
              <button className="border border-green-700 px-6 py-3 rounded-lg hover:bg-green-700 hover:text-white cursor-pointer duration-300">
                Explore
              </button>
            </div>
          </div>
          <div>
            <Swiper
              loop={true}
              spaceBetween={30}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="h-112.5 w-full object-cover rounded-xl pb-10"
            >
              <SwiperSlide>
                <div className="relative">
                  <div className="absolute inset-0 bg-black/20"></div>

                  <img
                    src={hero}
                    className="rounded-lg w-full object-cover"
                    alt=""
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="relative">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <img
                    src={herotwo}
                    className="rounded-lg w-full object-cover"
                    alt=""
                  />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="relative">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <img
                    src={herothree}
                    className="rounded-lg w-full object-cover"
                    alt=""
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
      <Categories />
    </>
  );
}
