import React, { useState } from "react";
import { assets } from "../assets/greencart_assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { useAppContext } from "../Context/AppContext";

const AddAddress = () => {
  const {token} = useAppContext();
  const [address, setaddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    country: "",
    phone: "",
    city: "",
    state: "",
    zipcode: "",
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setaddress((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async(e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post("/api/address/add",{address},{headers:{token}});
      if(data.success){
        toast.success(data.message);
      }else{
        toast.error("Address not Added")
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="mt-16 pb-16 px-4">
      <p className="text-2xl md:text-3xl text-gray-500 mb-4">
        Add Shipping <span className="font-semibold text-primary">Address</span>
      </p>

      <div className="flex flex-col md:flex-row justify-between mt-10 gap-10">
        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4 w-full max-w-md">
          {[
            { name: "firstName", placeholder: "First Name" },
            { name: "lastName", placeholder: "Last Name" },
            { name: "address", placeholder: "Address" },
            { name: "country", placeholder: "Country" },
            { name: "phone", placeholder: "Phone Number" },
            { name: "city", placeholder: "City" },
            { name: "state", placeholder: "State" },
            { name: "zipcode", placeholder: "Zip Code" },
          ].map(({ name, placeholder }) => (
            <input
              key={name}
              type="text"
              name={name}
              placeholder={placeholder}
              value={address[name]}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-primary"
            />
          ))}

          <button
            type="submit"
            className="bg-primary text-white py-2 px-4 rounded hover:bg-primary/90 transition"
          >
            Add Address
          </button>
        </form>

        <img
          className="md:mr-16 mb-16 md:mt-0 w-full max-w-sm object-contain"
          src={assets.add_address_iamge}
          alt="Add Address Illustration"
        />
      </div>
    </div>
  );
};

export default AddAddress;
