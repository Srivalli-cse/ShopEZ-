import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminOrders.css";

function AdminOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios
            .get("https://shopez-1-kjae.onrender.com/api/admin/orders", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setOrders(res.data))
            .catch((err) => console.log("Error fetching orders:", err));
    }, []);

    return (
        <div className="admin-orders-page">
            <h2 className="orders-title">All Orders</h2>

            {orders.map((order) => (
                <div key={order._id} className="order-card">
                    <p><strong>Name:</strong> {order.name}</p>
                    <p><strong>Email:</strong> {order.email}</p>
                    <p><strong>Address:</strong> {order.address}</p>
                    <p>
                        <strong>Order Date:</strong>{" "}
                        {new Date(order.orderDate).toLocaleDateString()}
                    </p>

                    <h4 className="product-heading">Ordered Products:</h4>

                    {order.products?.map((item, index) => (
                        <div key={index} className="product-card">
                            <div className="product-details">
                                <p><strong>Product:</strong> {item.title}</p>
                                <p><strong>Price:</strong> ₹{item.price}</p>
                                <p><strong>Quantity:</strong> {item.quantity}</p>

                            </div>

                            <img
                                src={item.mainImg}
                                alt={item.title}
                                className="product-image"
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/90";
                                }}
                            />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default AdminOrders;
