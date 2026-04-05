DROP DATABASE IF EXISTS library_db;
CREATE DATABASE library_db;
USE library_db;

-- 1. Users Table
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Student') DEFAULT 'Student',
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Books Table
CREATE TABLE books (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    author VARCHAR(100) NOT NULL,
    publisher VARCHAR(100),
    category VARCHAR(50),
    price DECIMAL(10, 2) NOT NULL,
    qty_total INT NOT NULL,
    qty_available INT NOT NULL,
    metadata JSON DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FULLTEXT idx_fts_books (title, author)
);

-- 3. Transactions Table (Issues & Returns)
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    book_id VARCHAR(50) NOT NULL,
    user_id VARCHAR(50) NOT NULL,
    type ENUM('Issue', 'Return') NOT NULL,
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    return_date DATE,
    fine_amount DECIMAL(10, 2) DEFAULT 0.00,
    status ENUM('Active', 'Completed', 'Overdue') DEFAULT 'Active',
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_valid_due_date CHECK (due_date >= issue_date),
    CONSTRAINT chk_valid_return_date CHECK (return_date IS NULL OR return_date >= issue_date)
);

-- Insert Sample Administrator
INSERT INTO users (id, name, email, password_hash, role, status) 
VALUES ('U1001', 'Admin', 'admin@library.com', 'admin123', 'Admin', 'Active');

-- Insert Sample Books
INSERT INTO books (id, title, author, publisher, category, price, qty_total, qty_available, metadata) 
VALUES 
('B001', 'The Golden Age of Print', 'Eliza Reed', 'Vintage Press', 'History', 450.00, 5, 5, '{"cover": "Hardcover", "pages": 312}'),
('B002', 'Ethical Archiving', 'Sarah Jenkins', 'Academic House', 'Philosophy', 320.00, 3, 3, '{"cover": "Paperback", "language": "English"}'),
('B003', 'Urban Architecture', 'Marcus Boyd', 'BuildPub', 'Science', 600.00, 8, 8, '{"cover": "Hardcover", "pages": 500, "weight_kg": 1.2}');
