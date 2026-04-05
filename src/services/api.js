export const API_BASE_URL = '/api';

export const fetchBooks = async () => {
    const response = await fetch(`${API_BASE_URL}/books`);
    if (!response.ok) throw new Error('Failed to fetch books');
    return response.json();
};

export const addBook = async (book) => {
    const response = await fetch(`${API_BASE_URL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
    });
    if (!response.ok) throw new Error('Failed to add book');
    return response.json();
};

export const deleteBook = async (id) => {
    const response = await fetch(`${API_BASE_URL}/books?id=${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete book');
    return response.json();
};

export const fetchUsers = async () => {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
};

export const addUser = async (user) => {
    const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
    });
    if (!response.ok) throw new Error('Failed to add user');
    return response.json();
};

export const fetchTransactions = async () => {
    const response = await fetch(`${API_BASE_URL}/transactions`);
    if (!response.ok) throw new Error('Failed to fetch transactions');
    return response.json();
};

export const issueBook = async (transaction) => {
    const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction),
    });
    if (!response.ok) throw new Error('Failed to issue book');
    return response.json();
};

export const returnBook = async (returnDetails) => {
    // returnDetails should contain { transactionId, returnDate, fineAmount }
    const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST', // The Servlet routes returns via POST if returnDate exists
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(returnDetails),
    });
    if (!response.ok) throw new Error('Failed to return book');
    return response.json();
};

export const login = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });
    
    if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Login failed');
    }
    return response.json();
};
