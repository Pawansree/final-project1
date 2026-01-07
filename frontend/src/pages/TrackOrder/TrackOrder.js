import React, { useContext, useEffect, useState, useCallback } from 'react'
import './TrackOrder.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { useSearchParams } from 'react-router-dom'

const TrackOrder = () => {
    const { url, token } = useContext(StoreContext);
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");
    const [orderData, setOrderData] = useState(null);

    // fetchOrderDetails function
    const fetchOrderDetails = useCallback(async () => {
        try {
            const response = await axios.post(url + "/api/order/status-info", { orderId }, { headers: { token } });
            if (response.data.success) {
                setOrderData(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching order status", error);
        }
    }, [url, token, orderId]);

    useEffect(() => {
        if (token && orderId) {
            fetchOrderDetails();
        }
    }, [token, orderId, fetchOrderDetails]);

    return (
        <div className='track-order'>
            <h2>Track Your Order</h2>
            {orderData ? (
                <div className="track-order-container">
                    <div className="order-info">
                        <p><b>Order ID:</b> {orderData._id}</p>
                        <p><b>Status:</b> <span className="status-text">{orderData.status}</span></p>
                    </div>
                    
                    <div className="status-bar">
                        {/* Status Check Logic */}
                        <div className={`status-item ${(orderData.status === "Food Processing" || orderData.status === "Out for delivery" || orderData.status === "Delivered") ? "active" : ""}`}>
                            <div className="dot"></div>
                            <p>Processing</p>
                        </div>
                        <div className={`status-item ${(orderData.status === "Out for delivery" || orderData.status === "Delivered") ? "active" : ""}`}>
                            <div className="dot"></div>
                            <p>Out for Delivery</p>
                        </div>
                        <div className={`status-item ${orderData.status === "Delivered" ? "active" : ""}`}>
                            <div className="dot"></div>
                            <p>Delivered</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="loading-container">
                    <p className='loading'>Loading order details...</p>
                </div>
            )}
        </div>
    )
}

export default TrackOrder;