import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const SellerLogin = () => {
  const navigate = useNavigate();
  const { Seller, setSeller } = useAppContext();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post("/api/seller/login", {
        email,
        password,
      });
      if (data.success) {

        setSeller(true);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (Seller) {
      navigate("/seller");
      return null;
    }
  }, [Seller]);

  return (
    !Seller && (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <form
          onSubmit={onSubmitHandler}
          className="w-full max-w-sm bg-white p-6 rounded-xl shadow-md space-y-5"
        >
          <h2 className="text-2xl font-semibold text-center text-gray-800">
            <span className="text-primary">Seller</span> Login
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition-all"
          >
            Login
          </button>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
