import React, { useEffect, useState } from 'react'
import './List.css'
import axios from "axios"
import { toast } from "react-toastify"

const List = ({ url }) => {

  const [list, setList] = useState([]);

  // Function to fetch the list - defined outside useEffect so removeFood can reuse it
  const fetchList = async () => {
    try {
      if (!url) return;
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Error fetching list");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Backend connection failed!");
    }
  };

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList(); // Refresh the list after removal
      } else {
        toast.error("Error removing item");
      }
    } catch (error) {
      console.error("Remove Error:", error);
      toast.error("Server error while removing");
    }
  }

  // Effect to load data on mount
  useEffect(() => {
    fetchList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Runs once on mount. Adding 'url' here is optional if it's constant.

  return (
    <div className='list add flex-col'>
      <p>All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        
        {list.length > 0 ? (
          list.map((item, index) => {
            return (
              <div key={index} className='list-table-format'>
                <img src={`${url}/images/` + item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>{item.category}</p>
                <p>${item.price}</p>
                <p onClick={() => removeFood(item._id)} className='cursor'>X</p>
              </div>
            )
          })
        ) : (
          <p className="no-data">No items found.</p>
        )}
      </div>
    </div>
  )
}

export default List;