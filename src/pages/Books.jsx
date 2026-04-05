import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Filter } from 'lucide-react';
import { fetchBooks, addBook, deleteBook } from '../services/api';
import './Books.css';

function Books() {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [newBook, setNewBook] = useState({
    title: '', author: '', publisher: '', category: '', price: '', qtyTotal: '', qtyAvailable: ''
  });

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setIsLoading(true);
      const data = await fetchBooks();
      setBooks(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load books. Is the Java backend running? Showing mock data instead.');
      setBooks([
        { id: 'B001', title: 'The Golden Age of Print', author: 'Eliza Reed', category: 'History', qtyAvailable: 5, price: 450 },
        { id: 'B002', title: 'Ethical Archiving', author: 'Sarah Jenkins', category: 'Philosophy', qtyAvailable: 3, price: 320 },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      // Create a clean copy with the auto-generated properties so we don't mutate React state directly
      const bookToSave = {
        ...newBook,
        qtyAvailable: parseInt(newBook.qtyTotal),
        price: parseFloat(newBook.price),
        id: 'B' + Date.now().toString().slice(-6)
      };
      
      await addBook(bookToSave);
      setIsModalOpen(false);
      loadBooks();
    } catch (err) {
      console.error(err);
      alert('Failed to save. Is the backend running?');
      setIsModalOpen(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      if(window.confirm('Delete this book?')) {
        await deleteBook(id);
        loadBooks();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete book.');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Book Management</h1>
          <p className="page-subtitle">Manage catalog, add new arrivals, and track inventory.</p>
        </div>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add New Book
        </button>
      </div>

      <div className="controls-bar">
        <div className="search-box">
          <Search size={18} className="icon" />
          <input 
            type="text" 
            placeholder="Search by title, author, or ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="secondary-btn">
          <Filter size={18} /> Filter
        </button>
      </div>
      
      {error && <div className="error-banner" style={{background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '8px', fontSize: '14px', marginBottom: '10px'}}>{error}</div>}

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Book Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th>Qty Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? <tr><td colSpan="7" style={{textAlign: 'center'}}>Loading data...</td></tr> : 
              books
                .filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             b.author.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             b.id.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((book) => (
              <tr key={book.id}>
                <td className="id-col">{book.id}</td>
                <td className="title-col"><strong>{book.title}</strong></td>
                <td>{book.author}</td>
                <td><span className="category-tag">{book.category}</span></td>
                <td>₹{book.price}</td>
                <td>
                  <span className={`qty-indicator ${book.qtyAvailable > 3 ? 'high' : 'low'}`}>
                    {book.qtyAvailable}
                  </span>
                </td>
                <td className="actions-col">
                  <button className="icon-btn edit"><Edit2 size={16} /></button>
                  <button className="icon-btn delete" onClick={() => handleDelete(book.id)}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Book</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form className="modal-form" onSubmit={handleAddSubmit}>
              <div className="form-group">

                <label>Book Title</label>
                <input type="text" required placeholder="e.g. The Great Gatsby" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Author</label>
                  <input type="text" required value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select required value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})}>
                    <option value="">Select Category...</option>
                    <option>History</option>
                    <option>Science</option>
                    <option>Art & Design</option>
                    <option>Philosophy</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" required value={newBook.price} onChange={e => setNewBook({...newBook, price: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Total Quantity</label>
                  <input type="number" required value={newBook.qtyTotal} onChange={e => setNewBook({...newBook, qtyTotal: e.target.value})} />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="primary-btn">Save Book</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Books;
