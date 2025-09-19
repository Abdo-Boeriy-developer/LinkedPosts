import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendLoginDate } from "../../Services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../../schema/LoginSchema";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signUp = async (userData) => {
    try {
      setLoading(true);
      const response = await sendLoginDate(userData);
      setLoading(false);
      if (response?.token) {
        localStorage.setItem("token", response.token);
        navigate("/");
      } else {
        setErrorMessage(response?.error || "Login failed, please try again.");
      }
    } catch (error) {
      setLoading(false);
      setErrorMessage("Something went wrong, please try again.");
    }
  };

  return (
    <div className="h-full  mt-5 w-[40%] mx-auto">
      <div
        className="container  flex flex-col
      justify-center items-center
      shadow-2xl py-10 px-2
      "
      >
        <h1 className="text-2xl mb-5 ">Register</h1>
        <form
          onSubmit={handleSubmit(signUp)}
          className="flex flex-col gap-5 w-100
         "
        >
          <input
            type="email"
            placeholder="email"
            className="w-100 p-3 border border-color border-gray-600 rounded-xl px-2 "
            {...register("email")}
          />
          <input
            type="password"
            placeholder="password"
            className="w-100 p-3 border border-color border-gray-600 rounded-xl px-2 "
            {...register("password")}
          />

          <button className="px-5 py-2 bg-red-500 rounded-2xl cursor-pointer text-white">
            Loign Now
          </button>
          <div>
            if You havent account Pleace{" "}
            <Link to="/register" className="text-red-500">
              register
            </Link>
          </div>
        </form>
        {loading ? <p>Loadding...</p> : ""}
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default Login;
