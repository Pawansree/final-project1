import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:4000"; 
    const [token, setToken] = useState("");
    
    const [search, setSearch] = useState(""); 
    const [showSearch, setShowSearch] = useState(false);
    
    const [food_list, setFoodList] = useState([
        { _id: "1", name: "Greek Salad", image: "https://images.unsplash.com/photo-1540420753441-4fa098315ea1?w=500", price: 12, description: "Fresh and healthy greek salad", category: "Salad" },
        { _id: "2", name: "Veg Salad", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500", price: 18, description: "Mixed garden fresh vegetables", category: "Salad" },
        { _id: "3", name: "Clover Salad", image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=500", price: 16, description: "Nutritious clover salad", category: "Salad" },
        { _id: "4", name: "Chicken Roll", image: "https://images.unsplash.com/photo-1626700051175-656a433b915d?w=500", price: 20, description: "Spicy and tasty chicken roll", category: "Rolls" },
        { _id: "5", name: "Lasagna Rolls", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500", price: 14, description: "Cheesy lasagna pasta rolls", category: "Rolls" },
        { _id: "6", name: "Peri Peri Rolls", image: "https://images.unsplash.com/photo-1606755962773-d323086432b7?w=500", price: 12, description: "Hot peri peri flavored rolls", category: "Rolls" },
        { _id: "7", name: "Garlic Mushroom", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", price: 20, description: "Mushroom sautéed with garlic", category: "Sandwich" },
        { _id: "8", name: "Veg Sandwich", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500", price: 15, description: "Classic grilled veg sandwich", category: "Sandwich" },
        { _id: "9", name: "Bread Sandwich", image: "https://images.unsplash.com/photo-1539252554452-da096e2824da?w=500", price: 14, description: "Healthy brown bread sandwich", category: "Sandwich" },
        { _id: "10", name: "Fruit Ice Cream", image: "https://images.unsplash.com/photo-1505394033343-43adc2f4478d?w=500", price: 22, description: "Mixed fruit flavored ice cream", category: "Desserts" },
        { _id: "11", name: "Jar Ice Cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500", price: 10, description: "Sweet dessert in a cute jar", category: "Desserts" },
        { _id: "12", name: "Vanilla Ice Cream", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9391?w=500", price: 12, description: "Classic creamy vanilla flavor", category: "Desserts" },
        { _id: "13", name: "Chicken Sandwich", image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500", price: 12, description: "Loaded chicken grilled sandwich", category: "Sandwich" },
        { _id: "14", name: "Vegan Sandwich", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500", price: 18, description: "Pure vegan protein sandwich", category: "Sandwich" },
        { _id: "15", name: "Grilled Sandwich", image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?w=500", price: 16, description: "Perfectly grilled cheese sandwich", category: "Sandwich" }
    ]);

    const fetchFoodList = async () => {
        try {
            const response = await axios.get(url + "/api/food/list");
            if (response.data.success && response.data.data.length > 0) {
                const backendData = response.data.data.map(item => ({
                    ...item,
                    image: item.image.startsWith("http") ? item.image : url + "/images/" + item.image
                }));
                setFoodList(backendData);
            }
        } catch (error) {
            console.log("Backend offline - showing online defaults");
        }
    }

    const loadCartData = async (userToken) => {
        try {
            const response = await axios.post(url + "/api/cart/get", {}, { headers: { token: userToken } });
            if (response.data.success) {
                setCartItems(response.data.cartData || {});
            }
        } catch (error) {
            console.log("Cart Sync Error:", error);
        }
    }

    const addToCart = async (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
        if (token) {
            try {
                await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
            } catch (error) {
                console.error("Failed to add to backend cart", error);
            }
        }
    }

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        if (token) {
            try {
                await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
            } catch (error) {
                console.error("Failed to remove from backend cart", error);
            }
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find((product) => product._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    }

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
                await loadCartData(storedToken);
            }
        }
        loadData();
    }, [])

    const contextValue = { 
        food_list, 
        cartItems, 
        setCartItems, 
        addToCart, 
        removeFromCart, 
        getTotalCartAmount, 
        url, 
        token, 
        setToken,
        search, setSearch,
        showSearch, setShowSearch
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;