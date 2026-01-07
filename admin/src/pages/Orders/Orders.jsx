import React, { useEffect, useState, useCallback } from 'react'
import './Orders.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = useCallback(async () => {
    try {
      if (!url) return;
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data.success) {
        setOrders(response.data.data.reverse());
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      console.error("Fetch error details:", error);
      toast.error("Backend server error");
    }
  }, [url]);

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value
      })
      if (response.data.success) {
        await fetchAllOrders(); 
        toast.success("Status Updated");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed");
    }
  }

  useEffect(() => {
    const loadData = async () => {
      await fetchAllOrders();
    };
    loadData();
  }, [fetchAllOrders]); 

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders && orders.length > 0 ? (
          orders.map((order, index) => (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon} alt="parcel" />
              <div>
                <p className='order-item-food'>
                  {order.items?.map((item, idx) => {
                    if (idx === order.items.length - 1) {
                      return item.name + " x " + item.quantity;
                    } else {
                      return item.name + " x " + item.quantity + ", ";
                    }
                  })}
                </p>
                <p className='order-item-name'>
                  {order.address?.firstName} {order.address?.lastName}
                </p>
                <div className='order-item-address'>
                  <p>{order.address?.street + ","}</p>
                  <p>{order.address?.city + ", " + order.address?.state + ", " + order.address?.zipcode}</p>
                </div>
                <p className='order-item-phone'>{order.address?.phone}</p>
              </div>
              <p>Items: {order.items?.length || 0}</p>
              <p>${order.amount}</p>
              <select onChange={(event) => statusHandler(event, order._id)} value={order.status}>
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        ) : (
          <p>Loading orders...</p>
        )}
      </div>
    </div>
  )
}

export default Orders;