package com.library.dao;

import com.library.model.Transaction;
import com.library.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class TransactionDAO {

    public List<Transaction> getAllTransactions() {
        List<Transaction> transactions = new ArrayList<>();
        String query = "SELECT * FROM transactions ORDER BY issue_date DESC";
        
        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(query);
             ResultSet rs = stmt.executeQuery()) {
            
            while (rs.next()) {
                transactions.add(extractTransactionFromResultSet(rs));
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return transactions;
    }

    public boolean issueBook(Transaction txn) {
        String callOut = "{CALL sp_IssueBook(?, ?, ?, ?, ?)}";
        
        try (Connection conn = DBConnection.getConnection();
             CallableStatement stmt = conn.prepareCall(callOut)) {
            
            stmt.setString(1, txn.getId());
            stmt.setString(2, txn.getUserId());
            stmt.setString(3, txn.getBookId());
            stmt.setDate(4, txn.getIssueDate());
            stmt.setDate(5, txn.getDueDate());
            
            stmt.execute();
            return true;
        } catch (SQLException e) {
            System.err.println("Failed to execute Stored Procedure sp_IssueBook!");
            e.printStackTrace();
        }
        return false;
    }

    public boolean returnBook(String transactionId, Date returnDate) {
        String callOut = "{CALL sp_ReturnBook(?, ?)}";
        
        try (Connection conn = DBConnection.getConnection();
             CallableStatement stmt = conn.prepareCall(callOut)) {
            
            stmt.setString(1, transactionId);
            stmt.setDate(2, returnDate);
            
            stmt.execute();
            return true;
        } catch (SQLException e) {
            System.err.println("Failed to execute Stored Procedure sp_ReturnBook!");
            e.printStackTrace();
        }
        return false;
    }

    private Transaction extractTransactionFromResultSet(ResultSet rs) throws SQLException {
        return new Transaction(
            rs.getString("id"),
            rs.getString("book_id"),
            rs.getString("user_id"),
            rs.getString("type"),
            rs.getDate("issue_date"),
            rs.getDate("due_date"),
            rs.getDate("return_date"),
            rs.getDouble("fine_amount"),
            rs.getString("status")
        );
    }
}
