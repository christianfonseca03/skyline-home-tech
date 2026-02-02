import React, { useState, useMemo } from "react";
import { useOrders } from "./utils/useOrders";

type FilterOption = "newest" | "oldest" | "mostExpensive";

export default function OrdersByUser() {
  const { userOrders, isLoading, error } = useOrders();
  const [filterOption, setFilterOption] = useState<FilterOption>("newest");

  const filteredOrders = useMemo(() => {
    if (!userOrders) return [];
    
    const sortedOrders = [...userOrders];
    
    switch (filterOption) {
      case "newest":
        return sortedOrders.sort((a, b) => 
          new Date(b.order_date).getTime() - new Date(a.order_date).getTime()
        );
      case "oldest":
        return sortedOrders.sort((a, b) => 
          new Date(a.order_date).getTime() - new Date(b.order_date).getTime()
        );
      case "mostExpensive":
        return sortedOrders.sort((a, b) => b.total_value - a.total_value);
      default:
        return sortedOrders;
    }
  }, [userOrders, filterOption]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-info"></div>
        <span className="ml-2">Loading orders...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-100 p-4 rounded-lg my-4">
        <p className="font-medium">Erro ao carregar pedidos</p>
        <p className="text-sm">{error.message}</p>
      </div>
    );
  }

  if (!userOrders || userOrders.length === 0) {
    return (
      <div className="bg-secondary/30 rounded-2xl p-6 shadow-lg mt-8 text-center border border-secondary/30">
        <h2 className="text-xl font-semibold mb-2">My orders</h2>
        <p className="text-gray-300">You haven&apos;t placed any orders yet.</p>
        <button className="mt-4 bg-info text-white px-4 py-2 rounded-full shadow hover:brightness-110 hover:saturate-125">Explore Products</button>
      </div>
    );
  }

  return (
    <section className="mt-8 w-full mb-8">
      <div className="bg-secondary/30 rounded-2xl p-4 md:p-6 shadow-lg border border-secondary/30">
        <div className="flex flex-col md:flex-row justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-center md:text-left">My Orders</h2>
          
          <div className="flex items-center mt-2 md:mt-0">
            <span className="text-sm mr-2 text-gray-300">Filter by:</span>
            <div className="flex space-x-2">
              <button 
                onClick={() => setFilterOption("newest")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  filterOption === "newest" 
                    ? "bg-info text-white" 
                    : "bg-secondary/30 text-secondary-content/80 hover:bg-secondary/40"
                }`}
              >
                Newest
              </button>
              <button 
                onClick={() => setFilterOption("oldest")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  filterOption === "oldest" 
                    ? "bg-info text-white" 
                    : "bg-secondary/30 text-secondary-content/80 hover:bg-secondary/40"
                }`}
              >
                Oldest
              </button>
              <button 
                onClick={() => setFilterOption("mostExpensive")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  filterOption === "mostExpensive" 
                    ? "bg-info text-white" 
                    : "bg-secondary/30 text-secondary-content/80 hover:bg-secondary/40"
                }`}
              >
                Most Expensive
              </button>
            </div>
          </div>
        </div>
        
        {/* Desktop version */}
        <div className="hidden md:block overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="text-white bg-secondary/40">
                <th className="rounded-tl-lg">Order</th>
                <th>Items</th>
                <th>Price</th>
                <th>Date</th>
                <th className="rounded-tr-lg">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-secondary/40 transition-colors border-b border-secondary/30 border-opacity-30">
                  <th className="font-medium">{order.id}</th>
                  <td>
                    {order.items?.map((item, index) => (
                      <div key={index} className="py-1">
                        <span className="font-medium text-info">{item.quantity}x</span> {item.name}
                      </div>
                    ))}
                  </td>
                  <td className="font-medium">${order.total_value}</td>
                  <td>{new Date(order.order_date).toLocaleDateString()}</td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === 'completed' ? 'bg-green-500 text-white' :
                      order.status === 'pending' ? 'bg-yellow-500 text-white' :
                      'bg-info text-white'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Mobile version - cards */}
        <div className="md:hidden space-y-4">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-secondary/30 rounded-2xl p-4 shadow border border-secondary/30 border-opacity-30">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">Order #{order.id}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  order.status === 'completed' ? 'bg-green-500 text-white' :
                  order.status === 'pending' ? 'bg-yellow-500 text-white' :
                  'bg-info text-white'
                }`}>
                  {order.status}
                </span>
              </div>
              
              <div className="space-y-2 my-3 border-t border-b border-secondary/30 py-2">
                {order.items?.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      <span className="text-info font-medium">{item.quantity}x</span> {item.name}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between text-sm">
                <div>
                  <span className="text-gray-300">Date:</span>
                  <span className="ml-1">{new Date(order.order_date).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-gray-300">Total:</span>
                  <span className="ml-1 font-medium">${order.total_value}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
