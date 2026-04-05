# Living Archive: DBMS Extension & Enhancement Plan

This document outlines a high-end Database Management System (DBMS) extension plan for the **Living Archive** project. The goal is to elevate the application from a standard CRUD app to an enterprise-grade, database-driven architecture suitable for a high-level DBMS semester project.

## Goal Description

As a Database Manager and Product Manager, the objective is to push core business logic into the database layer. This ensures data integrity at the lowest level, improves performance, and demonstrates mastery of advanced DBMS concepts including Normalization, Stored Procedures, Triggers, Views, Functions, Transactions (ACID properties), Security/Roles, **Data Automation (Events)**, and **Advanced Querying (Cursors, CTEs, FTS)**.

Every implementation step will be heavily debugged and reverified against the Java codebase to guarantee stability.

## User Review Required

> [!IMPORTANT]
> **Major Architectural Shift**: 
> Implementing these changes means that much of the business logic currently located in Java `DAO` classes (like checking available copies before issuing a book) will be moved inside MySQL **Stored Procedures**, **Events**, and **Triggers**. 
> Please review the additional advanced concepts (Phase 6 & 7) below!

## Proposed Changes

### Phase 1: Schema Normalization & Integrity (DDL & Constraints)
*Enhancing the foundational database structure to meet BCNF/3NF where applicable and ensure mathematical data accuracy.*

#### [MODIFY] `schema.sql` (Existing Schema)
- **Advanced Constraints**: Add table-level `CHECK` constraints (e.g., `CHECK (return_date >= issue_date)` in `Transactions`).
- **Data Normalization**: Extract `author` details from `Books` into a separate `Authors` table to resolve potential update anomalies and adhere to strict 3NF (Third Normal Form).
- **Indexing**: Add `INDEX` on `Books.isbn` and composite `INDEX` on `Transactions(user_id, book_id)`.

### Phase 2: Core Business Logic via Stored Procedures & Functions
*Shifting transaction logic from the application backend (Java) down to the DBMS.*

#### [NEW] `routines.sql` (Stored Procedures & Functions)
- **Stored Procedure**: `sp_IssueBook(p_user_id, p_book_id)`
  - *Logic*: Implements strict **ACID transactions** using `START TRANSACTION`, `COMMIT`, and `ROLLBACK` along with **SAVEPOINTs**.
- **Stored Procedure**: `sp_ReturnBook(p_transaction_id)`
  - *Logic*: Marks the transaction as returned and computes the fine dynamically.
- **User-Defined Function (UDF)**: `fn_CalculateFine(p_due_date, p_actual_return_date)`
  - *Logic*: Calculates fines dynamically based on days overdue and a fixed rate.

### Phase 3: Automation & Event Handling via Triggers
*Utilizing database triggers for seamless background operations and real-time state synchronization.*

#### [NEW] `triggers.sql`
- **Trigger**: `trg_AfterBookIssue` (`AFTER INSERT ON Transactions`)
  - Automatically decrements the `available_copies` count in `Books`.
- **Trigger**: `trg_AfterBookReturn` (`AFTER UPDATE ON Transactions`)
  - Automatically increments the `available_copies`.
- **Trigger**: `trg_AuditUsers` (`AFTER UPDATE ON Users`)
  - Inserts a record into a new `AuditLog` table whenever critical data changes.

### Phase 4: Analytical Reporting with Views & CTEs
*Abstracting complex SQL JOIN queries into secure, virtual tables for the frontend.*

#### [NEW] `views.sql`
- **View**: `vw_OverdueBooks`
  - A predefined `VIEW` highlighting issued books where `due_date < CURRENT_DATE`.
- **Advanced View containing CTEs**: `vw_CategoryPopularity`
  - Uses **Common Table Expressions (WITH clause)** to rank categories by total borrowing volume, providing sophisticated analytical data.

### Phase 5: Database Security & Access Control (DCL)
*Securing the environment from unauthorized access.*

#### [NEW] `users_roles.sql`
- **Roles & Permissions**: Create distinct MySQL users (`lib_admin_user`, `lib_app_user`) and `GRANT` specific privileges.

### Phase 6: Deep DBMS Automations (Events & Cursors) 🚀 *[NEW]*
*Deploying extreme advanced DBMS features to fully automate the system.*

#### [NEW] `events_cursors.sql`
- **MySQL Event Scheduler**: `evt_DailyFineUpdater`
  - A crontab-like internal database event running every midnight to locate overdue books and flag them or send alerts automatically without Java intervention.
- **Cursor Implementation**: `sp_GenerateMonthlyReport()`
  - A stored procedure that uses a Database **CURSOR** to loop row-by-row over the `Transactions` table to compile a complex monthly fines and usage summary.

### Phase 7: Full-Text Search Optimization 🚀 *[NEW]*
*Adding enterprise search logic directly inside the database engine.*

#### [MODIFY] `schema.sql`
- **Full-Text Indexing (FTS)**: Add a `FULLTEXT` index on `Books` (`title`, `description`).
- Swap standard `LIKE '%keyword%'` queries in the Java `BookDAO` to use `MATCH(title) AGAINST('keyword' IN NATURAL LANGUAGE MODE)` for ultra-fast text searching.

## Verification Plan & Debugging Strategy

Since we are acting as rigorous debuggers, every phase will follow this loop:
1. **Implement DB Object**: Write the SQL script (e.g., Trigger).
2. **Apply to Database**: Execute the SQL against the local MySQL instance.
3. **Refactor Java DAO**: Modify the Java class (e.g., `TransactionDAO.java`) to use `CallableStatement` or the new `VIEW`.
4. **Compile & Deploy**: `mvn clean package` and push to Tomcat.
5. **UI & End-to-End Test (Verify)**: Test the interaction directly from the dashboard/JSP and monitor Tomcat's catalina logs for any `SQLException` or `NullPointerException`.
6. If a broken route is found, fix and redeploy immediately before moving to the next Phase.
