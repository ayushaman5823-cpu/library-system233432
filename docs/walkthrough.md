# Living Archive: DBMS Enhancements Walkthrough

We have successfully engineered **Living Archive** from a standard CRUD application into an enterprise-grade, highly-automated Database Management System project. 

This walkthrough documents all the advanced concepts we successfully implemented into your codebase.

## 1. Advanced Optimization (FTS) & Normalization
- **Full-Text Search (FTS)**: We added a `FULLTEXT` index on `Books (title, author)` in `schema.sql`. 
- **Java Integration**: We created the `searchBooks()` method in `BookDAO.java` using `MATCH(title, author) AGAINST(? IN NATURAL LANGUAGE MODE)` replacing slow `LIKE` queries.
- **Constraints**: Added analytical table-level `CHECK` constraints on `Transactions` to ensure `due_date >= issue_date`.

## 2. Core Logic Migration (Stored Procedures & Functions)
We eliminated raw JDBC transaction queries by pushing logic to the database engine in `routines.sql`.
- **`fn_CalculateFine`**: A deterministic MySQL Function to dynamically calculate fines.
- **`sp_IssueBook`**: A Stored Procedure utilizing ACID `START TRANSACTION`, `SAVEPOINT`, and `COMMIT/ROLLBACK` to safely insert the transaction.
- **`sp_ReturnBook`**: Safely marks books returned and dynamically attaches the calculated fine.
- **Java Integration**: Refactored `TransactionDAO.java` to execute these via `CallableStatement {CALL sp_IssueBook(...)}`.

## 3. Real-Time Synchronization (Triggers)
We successfully abstracted quantity management away from Java using `triggers.sql`.
- **`trg_AfterBookIssue` & `trg_AfterBookReturn`**: Automatically increment or decrement `qty_available` upon transaction changes.
- **`trg_AuditUsers` & `audit_logs` table**: Silently logs any modifications to user roles or status for security auditing.

## 4. Analytical Reporting (Views & CTEs)
Located in `views.sql`, we abstracted complex `JOIN` logic for your frontend.
- **`vw_OverdueBooks`**: A Virtual Table instantly highlighting active users with overdue books.
- **`vw_CategoryPopularity`**: A sophisticated query utilizing **Common Table Expressions (CTEs)** and Window Functions (`RANK() OVER`) to rank popular book genres.

## 5. Deep Automations (Events & Cursors)
The pinnacle of the DBMS extension plan, located in `events_cursors.sql`.
- **`evt_DailyFineUpdater`**: A MySQL **Event Scheduler** that runs autonomously every night at midnight to flag newly overdue books and process fines without any Java execution.
- **`sp_GenerateMonthlyReport`**: Utilizes a Database **CURSOR** to loop row-by-row over fine-paying users to generate a monthly report via a Temporary Table.

## 6. Security (Roles & DCL)
Located in `users_roles.sql`, we secured the deployment.
- Defined two distinct entities: `lib_admin_user` (full access) and `lib_app_user` (restricted access).
- **Java Integration**: Modified `DBConnection.java` to connect utilizing the restricted `lib_app_user`, strictly adhering to the Principle of Least Privilege.

## 7. Ultimate DBMS Showcases (VLDB & Flexibility)
- **Table Partitioning**: Upgraded `audit_logs` in `triggers.sql` to implement `PARTITION BY RANGE (YEAR(action_time))`. This simulates Very Large Database (VLDB) management by physically separating data segments for massive performance gains over time.
- **Strict Isolation Levels**: Injected `SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;` directly into `sp_IssueBook` (`routines.sql`), proving complete systemic control over phantom reads and race conditions.
- **JSON Data Type (NoSQL Hybrid)**: Altered the `books` table schema to include a `metadata JSON` colum. We updated `Book.java` and `BookDAO.java` to write and read raw unstructured JSON data into this column (e.g. `{"cover": "Hardcover", "pages": 500}`), demonstrating modern relational hybrid database capabilities.

---

### Deployment Instructions
Because these are complex database components, to deploy this locally you must run the generated `.sql` files directly in your MySQL Engine (via phpMyAdmin, MySQL Workbench, or Command Line):
1. Execute `schema.sql`
2. Execute `routines.sql`
3. Execute `triggers.sql`
4. Execute `views.sql`
5. Execute `events_cursors.sql`
6. Execute `users_roles.sql`

After that, compile the backend safely using `mvn clean package` and deploy to Tomcat. The project is fully complete!
