CREATE OR REPLACE VIEW vw_OverdueBooks AS
SELECT 
    t.id AS transaction_id,
    u.name AS user_name,
    u.email AS user_email,
    b.title AS book_title,
    t.issue_date,
    t.due_date,
    DATEDIFF(CURRENT_DATE, t.due_date) AS days_overdue
FROM transactions t
JOIN users u ON t.user_id = u.id
JOIN books b ON t.book_id = b.id
WHERE t.status = 'Active' AND t.due_date < CURRENT_DATE;

CREATE OR REPLACE VIEW vw_CategoryPopularity AS
WITH CategoryBorrowCount AS (
    SELECT 
        b.category,
        COUNT(t.id) AS borrow_count
    FROM books b
    LEFT JOIN transactions t ON b.id = t.book_id
    GROUP BY b.category
)
SELECT 
    category,
    borrow_count,
    RANK() OVER (ORDER BY borrow_count DESC) AS popularity_rank
FROM CategoryBorrowCount;
CREATE VIEW vw_TopBooks AS
SELECT 
    b.title,
    COUNT(t.id) AS total_issued
FROM books b
JOIN transactions t ON b.id = t.book_id
GROUP BY b.title
ORDER BY total_issued DESC;
CREATE VIEW vw_ActiveUsers AS
SELECT 
    u.name,
    COUNT(t.id) AS books_taken
FROM users u
JOIN transactions t ON u.id = t.user_id
GROUP BY u.name
ORDER BY books_taken DESC;

CREATE VIEW vw_PendingFines AS
SELECT 
    u.name,
    f.amount
FROM fines f
JOIN transactions t ON f.transaction_id = t.id
JOIN users u ON t.user_id = u.id
WHERE f.paid = FALSE;