import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import './App.css'; 


import Login from './pages/Login';
import Signup from './pages/Signup';
import VendorDashboard from './pages/VendorDashboard';
import AddEditProduct from './pages/AddEditProduct';
import UserCatalog from './pages/UserCatalog';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

function App() {
  return (
    <StoreProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Vendor Routes */}
          <Route path="/vendor/dashboard" element={<VendorDashboard />} />
          <Route path="/vendor/add" element={<AddEditProduct />} />
          <Route path="/vendor/edit/:id" element={<AddEditProduct />} />
          
          {/* Protected User Routes */}
          <Route path="/catalog" element={<UserCatalog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          
          {/* Default to Login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </StoreProvider>
  );
}

export default App;