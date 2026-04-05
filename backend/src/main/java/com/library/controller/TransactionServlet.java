package com.library.controller;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonObject;
import com.library.dao.TransactionDAO;
import com.library.model.Transaction;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Date;
import java.util.List;
import java.io.InputStreamReader;

@WebServlet("/api/transactions")
public class TransactionServlet extends HttpServlet {
    private TransactionDAO transactionDAO;
    private Gson gson;

    @Override
    public void init() {
        transactionDAO = new TransactionDAO();
        gson = new GsonBuilder().setDateFormat("yyyy-MM-dd").create();
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");
        
        List<Transaction> txns = transactionDAO.getAllTransactions();
        PrintWriter out = resp.getWriter();
        out.print(gson.toJson(txns));
        out.flush();
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");
        PrintWriter out = resp.getWriter();

        try {
            // Note: Simplistic routing: if payload has 'returnDate', it's a return, else issue.
            JsonObject jsonObject = com.google.gson.JsonParser.parseReader(new InputStreamReader(req.getInputStream())).getAsJsonObject();
            
            if (jsonObject.has("returnDate")) {
                // Return Logic
                String txnId = jsonObject.get("transactionId").getAsString();
                Date returnDate = Date.valueOf(jsonObject.get("returnDate").getAsString());
                
                if (transactionDAO.returnBook(txnId, returnDate)) {
                    out.print("{\"status\":\"success\", \"message\":\"Book returned successfully. Fine applied dynamically!\"}");
                } else {
                    resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    out.print("{\"status\":\"error\", \"message\":\"Failed to return book\"}");
                }
            } else {
                // Issue Logic
                Transaction newTxn = gson.fromJson(jsonObject, Transaction.class);
                if (transactionDAO.issueBook(newTxn)) {
                    resp.setStatus(HttpServletResponse.SC_CREATED);
                    out.print("{\"status\":\"success\", \"message\":\"Book issued successfully\"}");
                } else {
                    resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    out.print("{\"status\":\"error\", \"message\":\"Failed to issue book (Book might be out of stock)\"}");
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.print("{\"status\":\"error\", \"message\":\"Invalid payload\"}");
        }
        out.flush();
    }
    
    @Override
    protected void doOptions(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setStatus(HttpServletResponse.SC_OK);
    }
}
