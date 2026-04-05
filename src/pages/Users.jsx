import React, { useState, useEffect } from 'react';
import { UserPlus, Search, Shield, User as UserIcon, Trash2, Edit2 } from 'lucide-react';
import { fetchUsers, addUser } from '../services/api';

function Users() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [newUser, setNewUser] = useState({
    id: '', name: '', email: '', role: 'Student', status: 'Active'
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      const data = await fetchUsers();
      setUsers(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load users. Is the Java backend running? Showing mock data instead.');
      setUsers([
        { id: 'U1001', name: 'Ayush Kumar', email: 'ayush@example.com', role: 'Admin', status: 'Active' },
        { id: 'U1002', name: 'Sarah Jenkins', email: 'sarah@student.edu', role: 'Student', status: 'Active' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      await addUser(newUser);
      setIsModalOpen(false);
      loadUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to register. Is the backend running?');
      setIsModalOpen(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Member Management</h1>
          <p className="page-subtitle">Manage library members, students, and administrators.</p>
        </div>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <UserPlus size={18} /> Register Member
        </button>
      </div>

      <div className="controls-bar">
        <div className="search-box">
          <Search size={18} className="icon" />
          <input 
            type="text" 
            placeholder="Search by name, email, or ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="error-banner" style={{background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '8px', fontSize: '14px', marginBottom: '10px'}}>{error}</div>}

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? <tr><td colSpan="6" style={{textAlign: 'center'}}>Loading data...</td></tr> : 
              users
                .filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             u.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             u.id.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((user) => (
              <tr key={user.id}>
                <td className="id-col">{user.id}</td>
                <td className="title-col"><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td>
                  <span className="category-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {user.role === 'Admin' ? <Shield size={14} /> : <UserIcon size={14} />} {user.role}
                  </span>
                </td>
                <td>
                  <span className={`qty-indicator ${user.status === 'Active' ? 'high' : 'low'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="actions-col">
                  <button className="icon-btn edit"><Edit2 size={16} /></button>
                  <button className="icon-btn delete"><Trash2 size={16} /></button>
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
              <h2>Register Member</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form className="modal-form" onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label>Member ID</label>
                <input type="text" required placeholder="e.g. U1005" value={newUser.id} onChange={e => setNewUser({...newUser, id: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" required placeholder="e.g. John Doe" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Role</label>
                  <select required value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                    <option value="Student">Student</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select required value={newUser.status} onChange={e => setNewUser({...newUser, status: e.target.value})}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="primary-btn">Register</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
