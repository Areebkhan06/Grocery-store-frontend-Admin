import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import axios from "axios";

const Orders = () => {
  const [myOrders, setmyOrders] = useState([]);
  const { currency } = useAppContext();

  const fetchMyOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const { data } = await axios.post("/api/order/user", {}, {
        headers: { token },
      });

      if (data.success) setmyOrders(data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "order placed":
        return "bg-yellow-100 text-yellow-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="mt-16 pb-20 px-4 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
        <p className="text-gray-500 mt-1">Track all your past orders below</p>
        <div className="w-20 h-1 mt-3 bg-primary rounded-full" />
      </div>

      {myOrders.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">You haven’t placed any orders yet.</p>
      ) : (
        myOrders.map((order) => (
          <div
            key={order._id}
            className="border border-gray-200 rounded-2xl shadow-md mb-10 overflow-hidden bg-white hover:shadow-lg transition"
          >
            <div className="bg-gray-50 px-6 py-4 flex flex-wrap justify-between text-sm text-gray-600">
              <span><strong>Order ID:</strong> {order._id.slice(-6)}</span>
              <span><strong>Payment:</strong> {order.paymentType}</span>
              <span><strong>Total:</strong> {currency}{order.amount}</span>
            </div>

            <div className="divide-y">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row gap-6 px-6 py-4 items-center md:items-start">
                  <div className="flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-lg object-cover border"
                    />
                  </div>

                  <div className="flex-1 w-full md:flex md:justify-between md:items-center">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-800">{item.product.name}</h2>
                      <p className="text-sm text-gray-500">Category: {item.product.category}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>

                    <div className="text-sm mt-4 md:mt-0 md:text-right">
                      <div
                        className={`inline-block px-3 py-1 rounded-full font-medium text-xs ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </div>
                      <p className="mt-2 text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="font-semibold text-gray-800 mt-1">
                        {currency}
                        {(item.product.offerPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
