import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const UserCatalog = () => {
  const { products, addToCart } = useStore();
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');

  const categories = [...new Set(products.map(p => p.category))];


  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) && 
    (filterCat === '' || p.category.toLowerCase() === filterCat.toLowerCase())
  );

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        Product Catalog
      </h2>

      {/*Search & Filter Section */}
      <div style={styles.filterBar}>
        <input 
          type="text"
          placeholder="Search products..." 
          value={search}
          onChange={e => setSearch(e.target.value)} 
          style={styles.searchInput}
        />
        
        <select 
          onChange={e => setFilterCat(e.target.value)} 
          style={styles.selectInput}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Product Grid*/}
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '40px', color: '#666' }}>
          No products found matching your criteria.
        </p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(p => (
            <div key={p.id} className="card">
              {/* Image with fallback */}
              <img 
                src={p.image && p.image.startsWith('http') ? p.image : 'https://via.placeholder.com/200?text=No+Image'} 
                alt={p.title} 
              />
              
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3>{p.title}</h3>
                <span style={{ fontSize: '0.9rem', color: '#666', marginBottom: '5px' }}>
                  {p.category}
                </span>
                <p className="price">${p.price}</p>
                
                {/* Spacer to push button to bottom */}
                <div style={{ flex: 1 }}></div>

                <button 
                  className="btn-primary" 
                  onClick={() => addToCart(p)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const styles = {
  filterBar: {
    display: 'flex',
    gap: '15px',
    marginBottom: '30px',
    flexWrap: 'wrap'
  },
  searchInput: {
    flex: 1,
    minWidth: '200px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px'
  },
  selectInput: {
    width: '200px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px'
  }
};

export default UserCatalog;