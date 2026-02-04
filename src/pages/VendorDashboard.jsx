import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const VendorDashboard = () => {
  const { products, deleteProduct, orders, currentUser } = useStore();

  const myProducts = products.filter(p => p.vendorId === currentUser?.id);

  
  const myOrders = orders.filter(order => 
    order.items.some(item => item.vendorId === currentUser?.id)
  );
  const totalEarnings = myOrders.reduce((total, order) => {
    
    const orderEarning = order.items
      .filter(item => item.vendorId === currentUser?.id)
      .reduce((sum, item) => sum + Number(item.price), 0);
      
    return total + orderEarning;
  }, 0);

  return (
    <div className="container">
      <div style={styles.header}>
        <h2>Vendor Dashboard</h2>
        <Link to="/vendor/add" className="btn-primary" style={{ textDecoration: 'none', width: 'auto' }}>
          + Add New Product
        </Link>
      </div>

      {/* --- Statistics Section --- */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <h3>Total Products</h3>
          <p>{myProducts.length}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Total Sales</h3>
          <p>{myOrders.length}</p>
        </div>
        <div style={styles.statCard}>
          <h3>Total Earnings</h3>
          <p>${totalEarnings.toFixed(2)}</p>
        </div>
      </div>

      <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />

      {/* --- Product Management Section --- */}
      <h3>My Product Catalog</h3>
      {myProducts.length === 0 ? (
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          You haven't uploaded any products yet. Click "Add New Product" to start.
        </p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myProducts.map(p => (
                <tr key={p.id}>
                  <td>
                    <img 
                      src={p.image} 
                      alt="mini" 
                      style={{ width: '50px', height: '50px', objectFit: 'contain', borderRadius: '4px' }} 
                    />
                  </td>
                  <td>
                    <strong style={{ display: 'block', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.title}
                    </strong>
                  </td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>{p.category}</td>
                  <td>
                    <Link to={`/vendor/edit/${p.id}`} style={{ marginRight: '15px', color: '#2563eb', fontWeight: 'bold', textDecoration: 'none' }}>
                      Edit
                    </Link> 
                    <button 
                      className="btn-danger" 
                      onClick={() => {
                        if(window.confirm('Are you sure you want to delete this product?')) {
                          deleteProduct(p.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />

      {/* --- Sales History Section --- */}
      <h3>Recent Sales History</h3>
      {myOrders.length === 0 ? (
        <p style={{ color: '#666', fontStyle: 'italic' }}>No sales yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {myOrders.map(order => (
            <li key={order.id} style={styles.orderItem}>
              <div>
                <strong>Order #{order.id}</strong>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>{order.date}</div>
              </div>
              <div>
                {/* Show items specific to this vendor in the order */}
                {order.items
                  .filter(item => item.vendorId === currentUser?.id)
                  .map((item, idx) => (
                    <div key={idx} style={{ fontSize: '0.9rem' }}>
                      1x {item.title.substring(0, 30)}... (${item.price})
                    </div>
                  ))
                }
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '20px'
  },
  statCard: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
    border: '1px solid #eee'
  },
  orderItem: {
    background: '#fff',
    padding: '15px',
    marginBottom: '10px',
    borderRadius: '6px',
    border: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
};

export default VendorDashboard;