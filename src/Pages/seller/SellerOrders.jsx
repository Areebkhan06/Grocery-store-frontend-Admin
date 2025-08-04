import React, { useEffect, useState } from "react";
import { useAppContext } from "../../Context/AppContext";
import { assets } from "../../assets/greencart_assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const SellerOrders = () => {
  const { currency } = useAppContext();
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) setOrders(data.orders);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Seller Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white border border-gray-200 shadow-md rounded-xl mb-6 p-5 space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Order Summary */}
            <div className="flex-1 space-y-2">
              <p className="text-gray-600 text-sm">
                <span className="font-medium text-gray-800">Order ID:</span> {order._id}
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Date:</span>{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Payment Info */}
            <div className="text-sm space-y-1 text-right md:text-left">
              <p className="text-gray-700">
                <span className="font-medium">Amount:</span>{" "}
                {currency}
                {order.amount.toFixed(2)}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Payment:</span> {order.paymentType}
              </p>
              <p className="text-sm text-gray-500">
                {order.isPaid ? "✅ Paid" : "⏳ Pending"}
              </p>
            </div>
          </div>

          {/* Products */}
          <div className="divide-y divide-gray-200">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center py-3 gap-4">
                <img
                  src={item.product.images[0] || assets.box_icon}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded-lg border"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{item.product.name}</p>
                  {item.quantity > 1 && (
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Address */}
          <div className="pt-4 text-sm text-gray-700 border-t">
            <p className="font-semibold mb-1">
              {order.address.firstName} {order.address.lastName}
            </p>
            <p>{order.address.address}, {order.address.city}</p>
            <p>{order.address.state}, {order.address.zipcode}</p>
            <p>{order.address.country}</p>
            <p className="text-gray-500 mt-1">{order.address.phone}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SellerOrders;
