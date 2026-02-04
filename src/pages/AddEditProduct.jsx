import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const AddEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addProduct, updateProduct, products } = useStore();
  
  const [form, setForm] = useState({ title: '', price: '', category: '', image: '', description: '' });

  useEffect(() => {
    if (id) {
      const productToEdit = products.find(p => p.id === parseInt(id));
      if (productToEdit) setForm(productToEdit);
    }
  }, [id, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateProduct(parseInt(id), form);
    } else {
      addProduct(form);
    }
    navigate('/vendor/dashboard');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto' }}>
      <h2>{id ? 'Edit Product' : 'Add New Product'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
        <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required />
        <input placeholder="Image URL" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <button type="submit">{id ? 'Update' : 'Add'} Product</button>
      </form>
    </div>
  );
};

export default AddEditProduct;