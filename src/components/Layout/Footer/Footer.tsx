import { Link } from "react-router-dom";
import amazonpay from "../../../assets/images/amazon-pay.png";
import paypal from "../../../assets/images/paypal.png";
import American from "../../../assets/images/American-Express-Color.png";
import master from "../../../assets/images/mastercard.webp";
import {
  faFacebook,
  faInstagram,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">
              <span className="text-green-700">e</span>cart
            </h2>
            <p className="text-gray-300 leading-7">
              Your one-stop shop for all your needs!
            </p>
            <p className="text-gray-300 leading-7">
              Discover the best products with amazing prices
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className=" text-gray-300 hover:text-green-700 text-semibold"
              >
                Home
              </Link>
              <Link
                to="/products"
                className=" text-gray-300 hover:text-green-700 text-semibold"
              >
                Products
              </Link>
              <Link
                to="/cart"
                className=" text-gray-300 hover:text-green-700 text-semibold"
              >
                Cart
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <p className="text-gray-300 font-semibold ">
                123 E-commerce St, Shop City, SC 12345
              </p>
              <p className="text-gray-300 font-semibold ">
                Email: info@ecart.com
              </p>
              <p className="text-gray-300 font-semibold ">
                Phone: (123) 456-7890
              </p>
            </div>
            <div className="flex gap-4 mt-4">
              <a
                href="#"
                className="text-2xl hover:text-green-500 transition duration-300 hover:scale-110"
              >
                <FontAwesomeIcon icon={faFacebook} />
              </a>

              <a
                href="#"
                className="text-2xl hover:text-green-500 transition duration-300 hover:scale-110"
              >
                <FontAwesomeIcon icon={faInstagram} />
              </a>

              <a
                href="#"
                className="text-2xl hover:text-green-500 transition duration-300 hover:scale-110"
              >
                <FontAwesomeIcon icon={faTwitter} />
              </a>

              <a
                href="#"
                className="text-2xl hover:text-green-500 transition duration-300 hover:scale-110"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 bg-gray-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-2xl font-bold">Subscribe to our Newsletter</h3>

            <p className="text-gray-300 mt-2">
              Get the latest updates and offers.
            </p>
          </div>

          <form className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg outline-none bg-white text-black w-full md:w-80"
            />

            <button className="bg-green-600 hover:bg-green-500 px-6 py-3 rounded-lg font-semibold transition duration-300 cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 py-6 border-y border-slate-500 mt-8">
          <h3 className="text-green-500 font-semibold">Payment Partners</h3>

          <div className="flex flex-wrap justify-center gap-4 items-center">
            <img
              src={amazonpay}
              alt="Amazon Pay"
              className="w-16 object-contain"
            />
            <img src={paypal} alt="PayPal" className="w-16 object-contain" />
            <img
              src={American}
              alt="American Express"
              className="w-16 object-contain"
            />
            <img
              src={master}
              alt="Mastercard"
              className="w-16 object-contain"
            />
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          © 2026 E-Commerce. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
