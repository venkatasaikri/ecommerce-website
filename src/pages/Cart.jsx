import React from 'react';
import { useStore } from '../context/StoreContext';

const Cart = () => {
  const { cart, removeFromCart, checkout } = useStore();

  const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <ul>
            {cart.map((item, idx) => (
              <li key={idx} style={{ borderBottom: '1px solid #eee', padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span>{item.title} - ${item.price}</span>
                <button onClick={() => removeFromCart(item.id)} style={{ color: 'red' }}>Remove</button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>
          <button onClick={checkout} style={{ padding: '10px 20px', background: 'green', color: 'white', border: 'none', fontSize: '18px' }}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;