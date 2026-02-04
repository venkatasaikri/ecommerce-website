import React, { createContext, useState, useEffect, useContext } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const local = localStorage.getItem('products');
    return local ? JSON.parse(local) : [];
  });

  const [cart, setCart] = useState(() => {
    const local = localStorage.getItem('cart');
    return local ? JSON.parse(local) : [];
  });

  const [orders, setOrders] = useState(() => {
    const local = localStorage.getItem('orders');
    return local ? JSON.parse(local) : [];
  });


  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const local = localStorage.getItem('registeredUsers');
    return local ? JSON.parse(local) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const local = localStorage.getItem('currentUser');
    return local ? JSON.parse(local) : null;
  });

  
  useEffect(() => {

    if (products.length === 0) {
      console.log("Fetching sample data from FakeStoreAPI...");
      fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
    
          const formattedData = data.map(item => ({
            ...item,
            vendorId: 'system' 
          }));
          setProducts(formattedData);
        })
        .catch(err => console.error("Error loading sample data:", err));
    }
  }, []);
  useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers)), [registeredUsers]);
  useEffect(() => {
    if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
    else localStorage.removeItem('currentUser');
  }, [currentUser]);

  const registerUser = (username, password, role) => {
    const exists = registeredUsers.find(u => u.username === username);
    if (exists) return { success: false, message: "Username already taken!" };
    const newUser = { id: Date.now(), username, password, role };
    setRegisteredUsers([...registeredUsers, newUser]);
    return { success: true, message: "Registration successful!" };
  };

  const loginUser = (username, password) => {
    const user = registeredUsers.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, role: user.role };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => setCurrentUser(null);


  const addProduct = (product) => {
    
    const newProduct = { 
      ...product, 
      id: Date.now(), 
      price: Number(product.price),
      vendorId: currentUser?.id 
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedData) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedData } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  
  const addToCart = (product) => setCart([...cart, product]);
  
  const removeFromCart = (productId) => {
  
    const index = cart.findIndex(i => i.id === productId);
    if (index > -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const checkout = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + Number(item.price), 0),
      date: new Date().toLocaleString(),
      userId: currentUser?.id
    };
    setOrders([...orders, newOrder]);
    setCart([]);
    alert("Purchase Successful!");
  };

  return (
    <StoreContext.Provider value={{
      products, cart, orders, currentUser,
      addProduct, updateProduct, deleteProduct,
      addToCart, removeFromCart, checkout,
      loginUser, logout, registerUser
    }}>
      {children}
    </StoreContext.Provider>
  );
};