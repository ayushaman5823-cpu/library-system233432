import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, Search, Clock, DollarSign } from 'lucide-react';
import { fetchTransactions, issueBook, returnBook } from '../services/api';
import './Transactions.css';

function Transactions() {
  const [activeTab, setActiveTab] = useState('all');
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('issue'); // 'issue' or 'return'

  // Forms states
  const [newTxn, setNewTxn] = useState({ id: '', bookId: '', userId: '', issueDate: '', dueDate: '' });
  const [returnTxn, setReturnTxn] = useState({ transactionId: '', returnDate: '', fineAmount: 0 });

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setIsLoading(true);
      const data = await fetchTransactions();
      setTransactions(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load transactions from Java backend. Showing mock data.');
      setTransactions([
        { id: 'T001', type: 'Issue', bookId: 'B001', userId: 'U1001', issueDate: '2026-03-20', dueDate: '2026-04-03', status: 'Active' },
        { id: 'T002', type: 'Return', bookId: 'B002', userId: 'U1002', returnDate: '2026-03-25', fineAmount: 0, status: 'Completed' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIssueSubmit = async (e) => {
    e.preventDefault();
    try {
      await issueBook(newTxn);
      setIsModalOpen(false);
      loadTransactions();
    } catch (err) {
      alert('Issue failed. Check if Book is out of stock or API is down.');
    }
  };

  const handleReturnSubmit = async (e) => {
    e.preventDefault();
    try {
      await returnBook(returnTxn);
      setIsModalOpen(false);
      loadTransactions();
    } catch (err) {
      alert('Return failed. Is the API up?');
    }
  };

  const openModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Issue & Return</h1>
          <p className="page-subtitle">Manage book checkouts, returns, and track late fines.</p>
        </div>
        <div className="transaction-actions">
          <button className="secondary-btn" onClick={() => openModal('return')}>
            <ArrowDownRight size={18} /> Process Return
          </button>
          <button className="primary-btn" onClick={() => openModal('issue')}>
            <ArrowUpRight size={18} /> Issue Book
          </button>
        </div>
      </div>

      <div className="controls-bar">
        <div className="search-box">
          <Search size={18} className="icon" />
          <input type="text" placeholder="Search transactions..." />
        </div>
        
        <div className="tabs">
          <button className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>All</button>
          <button className={`tab-btn ${activeTab === 'issue' ? 'active' : ''}`} onClick={() => setActiveTab('issue')}>Active Issues</button>
          <button className={`tab-btn ${activeTab === 'overdue' ? 'active' : ''}`} onClick={() => setActiveTab('overdue')}>Overdue</button>
        </div>
      </div>
      
      {error && <div className="error-banner" style={{background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '8px', fontSize: '14px', marginBottom: '10px'}}>{error}</div>}

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Txn ID</th>
              <th>Type</th>
              <th>Book Title</th>
              <th>Member Name</th>
              <th>Date / Due Date</th>
              <th>Status / Fine</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? <tr><td colSpan="6" style={{textAlign: 'center'}}>Loading data...</td></tr> : 
             transactions.map((txn) => (
              <tr key={txn.id}>
                <td className="id-col">{txn.id}</td>
                <td>
                  <span className={`type-indicator ${txn.type === 'Issue' ? 'issue' : 'return'}`}>
                    {txn.type === 'Issue' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {txn.type}
                  </span>
                </td>
                <td className="title-col"><strong>{txn.bookId}</strong></td>
                <td>{txn.userId}</td>
                <td>
                  {txn.type === 'Issue' ? (
                    <div className="date-group">
                      <span>{txn.issueDate}</span>
                      <span className="due-date">Due: {txn.dueDate}</span>
                    </div>
                  ) : (
                    <span>{txn.returnDate}</span>
                  )}
                </td>
                <td>
                  {txn.type === 'Issue' ? (
                     <span className={`qty-indicator ${txn.status === 'Active' ? 'high' : 'low'}`}>
                        {txn.status === 'Overdue' ? <Clock size={12} style={{marginRight: '4px'}} /> : ''}
                        {txn.status}
                     </span>
                  ) : (
                     <span className="fine-indicator">
                        <DollarSign size={14} /> Fine: ₹{txn.fineAmount}
                     </span>
                  )}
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
              <h2>{modalType === 'issue' ? 'Issue Book' : 'Process Return'}</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
              {modalType === 'issue' ? (
                <form className="modal-form" onSubmit={handleIssueSubmit}>
                  <div className="form-group">
                    <label>Transaction ID</label>
                    <input type="text" required placeholder="e.g. T004" value={newTxn.id} onChange={e => setNewTxn({...newTxn, id: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Member ID</label>
                    <input type="text" required placeholder="e.g. U1001" value={newTxn.userId} onChange={e => setNewTxn({...newTxn, userId: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Book ID</label>
                    <input type="text" required placeholder="e.g. B001" value={newTxn.bookId} onChange={e => setNewTxn({...newTxn, bookId: e.target.value})} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Issue Date</label>
                      <input type="date" required value={newTxn.issueDate} onChange={e => setNewTxn({...newTxn, issueDate: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Due Date</label>
                      <input type="date" required value={newTxn.dueDate} onChange={e => setNewTxn({...newTxn, dueDate: e.target.value})} />
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button type="submit" className="primary-btn">Confirm Issue</button>
                  </div>
                </form>
              ) : (
                <form className="modal-form" onSubmit={handleReturnSubmit}>
                  <div className="form-group">
                    <label>Transaction ID</label>
                    <input type="text" required placeholder="e.g. T004" value={returnTxn.transactionId} onChange={e => setReturnTxn({...returnTxn, transactionId: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Return Date</label>
                    <input type="date" required value={returnTxn.returnDate} onChange={e => setReturnTxn({...returnTxn, returnDate: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Calculated Fine (₹)</label>
                    <input type="number" required value={returnTxn.fineAmount} onChange={e => setReturnTxn({...returnTxn, fineAmount: e.target.value})} />
                  </div>
                  
                  <div className="modal-actions">
                    <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button type="submit" className="primary-btn">Complete Return</button>
                  </div>
                </form>
              )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
