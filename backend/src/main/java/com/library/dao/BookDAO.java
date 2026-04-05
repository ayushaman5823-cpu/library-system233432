package com.library.dao;

import com.library.model.Book;
import com.library.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class BookDAO {

    public List<Book> getAllBooks() {
        List<Book> books = new ArrayList<>();
        String query = "SELECT * FROM books";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(query);
             ResultSet rs = stmt.executeQuery()) {
            
            while (rs.next()) {
                books.add(extractBookFromResultSet(rs));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return books;
    }

    public boolean addBook(Book book) {
        String query = "INSERT INTO books (id, title, author, publisher, category, price, qty_total, qty_available, metadata) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(query)) {
            
            stmt.setString(1, book.getId());
            stmt.setString(2, book.getTitle());
            stmt.setString(3, book.getAuthor());
            stmt.setString(4, book.getPublisher());
            stmt.setString(5, book.getCategory());
            stmt.setDouble(6, book.getPrice());
            stmt.setInt(7, book.getQtyTotal());
            stmt.setInt(8, book.getQtyAvailable());
            stmt.setString(9, book.getMetadata());
            
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Database Error adding book: " + e.getMessage());
            throw new RuntimeException("DB Error: " + e.getMessage(), e);
        }
    }

    
    public boolean deleteBook(String id) {
        String query = "DELETE FROM books WHERE id = ?";
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(query)) {
             
            stmt.setString(1, id);
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return false;
    }

    public List<Book> searchBooks(String keyword) {
        List<Book> books = new ArrayList<>();
        // Use the newly added FULLTEXT index MATCH(...) AGAINST(...)
        String query = "SELECT * FROM books WHERE MATCH(title, author) AGAINST(? IN NATURAL LANGUAGE MODE)";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(query)) {
             
            stmt.setString(1, keyword);
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    books.add(extractBookFromResultSet(rs));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return books;
    }

    private Book extractBookFromResultSet(ResultSet rs) throws SQLException {
        return new Book(
            rs.getString("id"),
            rs.getString("title"),
            rs.getString("author"),
            rs.getString("publisher"),
            rs.getString("category"),
            rs.getDouble("price"),
            rs.getInt("qty_total"),
            rs.getInt("qty_available"),
            rs.getString("metadata")
        );
    }
}
