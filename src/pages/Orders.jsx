import React from 'react';
import { useStore } from '../context/StoreContext';

const Orders = () => {
  const { orders } = useStore();

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Order History</h2>
      {orders.length === 0 ? (
        <p>No past orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            <div style={styles.header}>
              <strong>Order ID: {order.id}</strong>
              <span>{order.date}</span>
            </div>
            <ul style={styles.list}>
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.title} - ${item.price}
                </li>
              ))}
            </ul>
            <div style={styles.total}>
              <strong>Total Paid: ${order.total}</strong>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  orderCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '15px',
    backgroundColor: '#f9f9f9',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    borderBottom: '1px solid #eee',
    paddingBottom: '5px',
  },
  list: {
    listStyleType: 'none',
    padding: 0,
    margin: '10px 0',
  },
  total: {
    textAlign: 'right',
    marginTop: '10px',
    fontSize: '1.1rem',
    color: 'green',
  },
};

export default Orders;