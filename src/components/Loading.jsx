import React from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Loading = () => {
  const navigate = useNavigate();
  let { search } = useLocation();
  const query = new URLSearchParams(search)
  const nextUrl = query.get("next");

  

  useEffect(()=>{
    if(nextUrl){
      setTimeout(() => {
        navigate(`/orders`);
      }, 5000);
    }
  },[nextUrl])
  
  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="w-16 h-16 border-4 border-gray-200 border-t-green-500 rounded-full animate-spin"></div>
    </div>
  );
};

export default Loading;
