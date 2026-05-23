import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useContext } from "react";
import { UserContext } from "../../Context/User.context";
import { CartContext } from "../../Context/Cart.context";
import { Helmet } from "react-helmet-async";
export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const userContext = useContext(UserContext);
  const cartContext = useContext(CartContext);

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid Email").required("Email Is Required"),
    password: Yup.string().required("Password Is Required"),
  });
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const options = {
          url: "https://ecommerce.routemisr.com/api/v1/auth/signin",
          method: "POST",
          data: values,
        };
        const { data } = await axios.request(options);
        if (data.message === "success") {
          localStorage.setItem("token", data.token);

          userContext?.login(data.token);
          await cartContext?.getCartProducts();

          toast.success("Login Successfully");

          setTimeout(() => {
            navigate("/home", { replace: true });
          }, 1500);
        }
      } catch (error: unknown) {
        const message =
          axios.isAxiosError(error) && error.response?.data?.message
            ? error.response.data.message
            : error instanceof Error
              ? error.message
              : "Invalid Email or Password";
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    },
  });
  return (
    <>
      <Helmet>
        <title>Login | E-Commerce</title>

        <meta property="og:title" content="Login Page" />
        <meta property="og:description" content="Login to your account" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="py-16 flex justify-center items-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-center mb-8">Login</h2>
          <form className="space-y-5" onSubmit={formik.handleSubmit}>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-green-600"
              />
              {formik.errors.email && formik.touched.email && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-green-600"
              />
              {formik.errors.password && formik.touched.password && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 hover:bg-green-500 text-white py-3 rounded-lg font-semibold transition duration-300 cursor-pointer"
            >
              {isLoading ? "Loading..." : "Login"}
            </button>
            <p className="text-center text-gray-600">
              Don’t have an account?{" "}
              <Link to="/register" className="text-green-600 font-semibold">
                Register
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
