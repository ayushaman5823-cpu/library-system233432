package com.library.controller;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.library.dao.UserDAO;
import com.library.model.User;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.InputStreamReader;

@WebServlet("/api/auth/login")
public class AuthServlet extends HttpServlet {
    private UserDAO userDAO;
    private Gson gson;

    @Override
    public void init() {
        userDAO = new UserDAO();
        gson = new Gson();
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");
        PrintWriter out = resp.getWriter();

        try {
            JsonObject jsonObject = com.google.gson.JsonParser.parseReader(new InputStreamReader(req.getInputStream())).getAsJsonObject();

            // Null-safe extraction of credentials
            if (!jsonObject.has("email") || !jsonObject.has("password")) {
                resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.print("{\"status\":\"error\", \"message\":\"Email and password are required.\"}");
                out.flush();
                return;
            }

            String email = jsonObject.get("email").getAsString().trim();
            String password = jsonObject.get("password").getAsString();

            System.out.println("[AuthServlet] Login attempt for: " + email);

            User user = userDAO.getUserByEmail(email);

            // Plain-text comparison (academic project; use BCrypt in production)
            if (user != null && user.getPasswordHash() != null && user.getPasswordHash().equals(password)) {
                if ("Inactive".equals(user.getStatus())) {
                    System.out.println("[AuthServlet] Login rejected - inactive account: " + email);
                    resp.setStatus(HttpServletResponse.SC_FORBIDDEN);
                    out.print("{\"status\":\"error\", \"message\":\"Account is inactive. Contact administrator.\"}");
                } else {
                    System.out.println("[AuthServlet] Login successful: " + email);
                    resp.setStatus(HttpServletResponse.SC_OK);
                    user.setPasswordHash(null); // Never send password back to client
                    out.print("{\"status\":\"success\", \"message\":\"Login successful\", \"user\": " + gson.toJson(user) + "}");
                }
            } else {
                System.out.println("[AuthServlet] Login failed - invalid credentials for: " + email);
                resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                out.print("{\"status\":\"error\", \"message\":\"Invalid email or password.\"}");
            }
        } catch (Exception e) {
            System.err.println("[AuthServlet] Unexpected error: " + e.getMessage());
            e.printStackTrace();
            resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"status\":\"error\", \"message\":\"Internal server error. Please try again.\"}");
        }
        out.flush();
    }

    @Override
    protected void doOptions(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        // Handled by CorsFilter
        resp.setStatus(HttpServletResponse.SC_OK);
    }
}
