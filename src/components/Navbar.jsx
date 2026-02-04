import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { currentUser, logout, cart } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav>
      <div>E-Commerce Sim {currentUser && `(${currentUser.role})`}</div>
      <div>
        {/* If User is NOT logged in */}
        {!currentUser && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        {/* If VENDOR is logged in */}
        {currentUser?.role === 'vendor' && (
          <>
            <Link to="/vendor/dashboard">Dashboard</Link>
            <Link to="/vendor/add">Add Product</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}

        {/* If CUSTOMER is logged in */}
        {currentUser?.role === 'user' && (
          <>
            <Link to="/catalog">Catalog</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/cart">Cart ({cart.length})</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;