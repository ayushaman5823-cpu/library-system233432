# The Living Archive: Library Management System

![The Living Archive](https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop)

A modern, full-stack Single Page Application (SPA) designed to revolutionize library inventory and member management. Featuring an aesthetic, glassmorphism-inspired React frontend backed by a robust, relational Java REST API backend.

## 🚀 Key Features

*   **Modern Aesthetic Dashboard:** A stunning React frontend utilizing CSS Grid/Flexbox, dynamic gradients, and glassmorphism.
*   **Book Inventory Management:** Add, Update, Delete, and Search across the entire book catalog.
*   **Member Registry:** Unified Admin and Student user management roles with active/inactive status tracking.
*   **Transaction Processing:** Issue books (automatically decrementing stock) and Process Returns (calculating overdue fines).
*   **RESTful Java Backend:** A robust API built without heavy frameworks using raw Java Servlets, Maven, and Google Gson.
*   **Transaction Safety:** SQL transactions ensure database atomicity when checking out books.

---

## 🛠️ Technology Stack

### Frontend
*   **React 18** (via Vite)
*   **React Router v6** (Client-side routing)
*   **Lucide React** (Modern SVG Iconography)
*   **Vanilla CSS3** (Custom design system without external CSS frameworks)

### Backend
*   **Java 11+**
*   **Java Servlet API** (RESTful Endpoints)
*   **JDBC** (Database Connectivity)
*   **MySQL 8** (Relational Database)
*   **Maven** (Dependency Management & Build Tool)

---

## ⚙️ Local Development Setup

### 1. Database Setup (MySQL)
The backend relies on a MySQL database named `library_db`.
1. Make sure you have MySQL installed and running (e.g., via XAMPP, WAMP, or standalone).
2. Open your MySQL client (e.g., MySQL Workbench or CLI).
3. Execute the provided SQL script to build the schema and insert mock data:
   ```bash
   mysql -u root -p < backend/schema.sql
   ```
*(Note: The default `DBConnection.java` assumes the user `root` with no password. If your local DB has a password, update `backend/src/main/java/com/library/util/DBConnection.java`).*

### 2. Backend Setup (Java API)
We've included the Tomcat7 Maven plugin, allowing you to run the API without installing a separate server.
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Start the server using Maven:
   ```bash
   mvn tomcat7:run
   ```
3. The API will now be successfully running at `http://localhost:8080/library-backend/api/...`

### 3. Frontend Setup (React)
1. Open a separate terminal and navigate to the project root directory:
   ```bash
   cd library
   ```
2. Install the necessary Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Access the gorgeous UI at `http://localhost:5173/`

---

## 📡 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/books` | Fetch all books in inventory |
| `POST` | `/api/books` | Add a new book to the catalog |
| `DELETE` | `/api/books?id=...` | Delete a specific book |
| `GET` | `/api/users` | Fetch all registered members |
| `POST` | `/api/users` | Register a new member |
| `GET` | `/api/transactions` | View all active and completed logs |
| `POST` | `/api/transactions` | Issue a book or Process a Return |

*(Note: Data payloads are structured in JSON format. The frontend automatically handles the parsing and stringifications via `src/services/api.js`)*

---

### Project Status / Academic Context
Built as an end-to-end Full Stack showcase isolating the raw capabilities of Java Servlets (MVC Pattern) paired with modern React component architecture. 
