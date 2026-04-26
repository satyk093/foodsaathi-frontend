import React, { useEffect, useState } from "react";
import Navbar from "../../components/common/Navbar";
import API from "../../services/api";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      API.get(`/orders/${user.email}`)
        .then(res => setOrders(res.data))
        .catch(() => alert("Error loading orders"));
    }
  }, []);

  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>My Orders 📦</h2>

      <div style={{ textAlign: "center" }}>
        {orders.length === 0 ? (
          <p>No orders yet ❌</p>
        ) : (
          orders.map(order => (
            <div key={order.id} style={styles.card}>
              <p><b>Email:</b> {order.email}</p>
              <p><b>Items:</b> {order.items.join(", ")}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    margin: "10px",
    padding: "10px"
  }
};

export default OrderHistory;