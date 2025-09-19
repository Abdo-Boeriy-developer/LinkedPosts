import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendRegisterDate } from "../../Services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../../schema/RegisterShema.js";

const Register = () => {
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
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
  });

  const signUp = async (userData) => {
    setLoading(true);
    const response = await sendRegisterDate(userData);
    setLoading(false);
    if (response.message) {
      navigate("/login");
    } else {
      setErrorMessage(response.error);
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
            type="text"
            placeholder="Name"
            className={`w-100 p-3 border border-color border-gray-600 rounded-xl px-2
              
              `}
            {...register("name")}
          />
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
          <input
            type="password"
            placeholder="repassword"
            className="w-100 p-3 border border-color border-gray-600 rounded-xl px-2 "
            {...register("rePassword")}
          />
          <div className="flex gap-3">
            <input
              type="date"
              className="w-100 p-3 border border-color border-gray-600 rounded-xl px-2 "
              {...register("dateOfBirth")}
            />
            {errors.dateOfBirth && <p>{errors.dateOfBirth.message}</p>}
            <select
              id=""
              aria-label="Select your Gender"
              className="w-100 p-3 border border-color border-gray-600 rounded-xl px-2 "
              placeholder="select your Gender"
              defaultValue={"Male"}
              {...register("gender")}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <button className="px-5 py-2 bg-red-500 rounded-2xl cursor-pointer text-white">
            Loign
          </button>
          <div>
            if You havent account Pleace{" "}
            <Link to="/login" className="text-red-500">
              Login
            </Link>
          </div>
        </form>
        {loading ? <p>Loadding...</p> : ""}
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default Register;
