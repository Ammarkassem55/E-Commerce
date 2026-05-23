import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";

export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().min(3, "Min 3 characters").required("Name Is Required"),
    email: Yup.string().email("Invalid Email").required("Email Is Required"),
    password: Yup.string()
      .matches(/^[A-Z][a-z0-9]{6,}$/, "Password must start with capital letter")
      .required("Password Is Required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "Password Must Match")
      .required("Confirm Your Password"),
    // phone: Yup.string()
    //   .matches(/^(02)?01[0125][0-9]{8}/, "Invalid Phone Number")
    //   .required("Phone Is Required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      // phone: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const options = {
          url: "https://ecommerce.routemisr.com/api/v1/auth/signup",
          method: "POST",
          data: values,
        };
        const { data } = await axios.request(options);
        if (data.message === "seccess") {
          toast.success("Account Created Successfully");
          setTimeout(() => {
            navigate("/login");
          }, 1500);
        }
      } catch (error: unknown) {
        const message =
          axios.isAxiosError(error) && error.response?.data?.message
            ? error.response.data.message
            : error instanceof Error
              ? error.message
              : "Something went Wrong";
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <>
      <Helmet>
        <title>Register | E-Commerce</title>

        <meta property="og:title" content="Create Account" />
        <meta property="og:description" content="Register a new account" />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="py-16 flex justify-center items-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8  ">
          <h2 className="text-4xl font-bold text-center mb-8">
            Create Account
          </h2>
          <form onSubmit={formik.handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-green-600"
              />

              {formik.errors.name && formik.touched.name && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.name}
                </p>
              )}
            </div>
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
            <div>
              <input
                type="password"
                name="rePassword"
                placeholder="Confirm Password"
                value={formik.values.rePassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-green-600"
              />

              {formik.errors.rePassword && formik.touched.rePassword && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.rePassword}
                </p>
              )}
            </div>
            {/* <div>
            <input
              type="number"
              name="phone"
              placeholder="Phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-green-600"
            />

            {formik.errors.phone && formik.touched.phone && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div> */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 hover:bg-green-500 text-white py-3 rounded-lg font-semibold transition duration-300 cursor-pointer"
            >
              {isLoading ? "Loading...." : "Register"}
            </button>
            <p className="text-center text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-green-600 font-semibold">
                Login
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
