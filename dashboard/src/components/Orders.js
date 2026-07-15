import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { API_URL, authHeader, logout } from "../utils/auth";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_URL}/allOrders`, { headers: authHeader() })
  
      .then((res) => setOrders(res.data))
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          logout();
        } else {
          console.error("Failed to load orders:", err);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return null;
  }

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders today</p>

          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({orders.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>Mode</th>
          </tr>

          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order.name}</td>
              <td>{order.qty}</td>
              <td>{Number(order.price).toFixed(2)}</td>
              <td className={order.mode === "BUY" ? "profit" : "loss"}>{order.mode}</td>
            </tr>
          ))}
        </table>
      </div>
    </>
  );
};

export default Orders;
