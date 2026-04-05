DELIMITER //

-- Ensure Event Scheduler is running
SET GLOBAL event_scheduler = ON //

CREATE EVENT IF NOT EXISTS evt_DailyFineUpdater
ON SCHEDULE EVERY 1 DAY STARTS (TIMESTAMP(CURRENT_DATE) + INTERVAL 1 DAY)
DO
BEGIN
    -- Automatically calculate fines and flag overdue active transactions globally every midnight!
    UPDATE transactions 
    SET fine_amount = fn_CalculateFine(due_date, CURRENT_DATE),
        status = 'Overdue'
    WHERE type = 'Issue' AND status IN ('Active', 'Overdue') AND due_date < CURRENT_DATE;
END //

CREATE PROCEDURE sp_GenerateMonthlyReport()
BEGIN
    DECLARE v_done INT DEFAULT FALSE;
    DECLARE v_user_name VARCHAR(100);
    DECLARE v_book_title VARCHAR(200);
    DECLARE v_fine DECIMAL(10,2);
    
    -- Cursor declaration
    DECLARE cur_fines CURSOR FOR 
        SELECT u.name, b.title, t.fine_amount 
        FROM transactions t
        JOIN users u ON t.user_id = u.id
        JOIN books b ON t.book_id = b.id
        WHERE t.fine_amount > 0 AND MONTH(t.issue_date) = MONTH(CURRENT_DATE);
        
    -- Cursor end handler
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = TRUE;
    
    -- Temporary reporting table
    CREATE TEMPORARY TABLE IF NOT EXISTS tmp_monthly_report (
        user_name VARCHAR(100),
        book_title VARCHAR(200),
        fine_amount DECIMAL(10,2)
    );
    
    TRUNCATE TABLE tmp_monthly_report;
    
    OPEN cur_fines;
    
    read_loop: LOOP
        FETCH cur_fines INTO v_user_name, v_book_title, v_fine;
        
        IF v_done THEN
            LEAVE read_loop;
        END IF;
        
        INSERT INTO tmp_monthly_report (user_name, book_title, fine_amount) 
        VALUES (v_user_name, v_book_title, v_fine);
    END LOOP;
    
    CLOSE cur_fines;
    
    -- Return exactly what the cursor generated
    SELECT * FROM tmp_monthly_report;
END //

DELIMITER ;
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    message VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE
);
CREATE EVENT evt_SendOverdueNotifications
ON SCHEDULE EVERY 1 DAY
DO
BEGIN
    INSERT INTO notifications (user_id, message)
    SELECT user_id, CONCAT('Book overdue! Please return immediately.')
    FROM transactions
    WHERE status = 'Overdue';
END //

DELIMITER ;
CREATE TABLE monthly_summary (
    month_year VARCHAR(10),
    total_books_issued INT,
    total_fines DECIMAL(10,2)
);
DELIMITER //

CREATE EVENT evt_MonthlySummary
ON SCHEDULE EVERY 1 MONTH
DO
BEGIN
    INSERT INTO monthly_summary
    SELECT 
        DATE_FORMAT(CURRENT_DATE, '%Y-%m'),
        COUNT(*),
        SUM(fine_amount)
    FROM transactions;
END //

DELIMITER ;
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id INT,
    amount DECIMAL(10,2),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    method VARCHAR(50)
);
CREATE PROCEDURE sp_PayFine(IN tid INT)
BEGIN
    INSERT INTO payments (transaction_id, amount)
    SELECT id, fine_amount FROM transactions WHERE id = tid;

    UPDATE transactions 
    SET fine_amount = 0 
    WHERE id = tid;
END //

DELIMITER ;
CREATE VIEW vw_AdminOnlyData AS
SELECT * FROM users WHERE role = 'Admin';
CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    book_id INT,
    status ENUM('Pending','Completed'),
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER trg_AutoIssueReserved
AFTER UPDATE ON books
FOR EACH ROW
BEGIN
    IF NEW.qty_available > 0 THEN
        UPDATE reservations 
        SET status = 'Completed'
        WHERE book_id = NEW.id AND status = 'Pending'
        LIMIT 1;
    END IF;
END //

DELIMITER 
CREATE VIEW vw_TopLateUsers AS
SELECT 
    u.name,
    COUNT(*) AS late_count
FROM transactions t
JOIN users u ON t.user_id = u.id
WHERE t.status = 'Overdue'
GROUP BY u.name
ORDER BY late_count DESC;
CREATE VIEW vw_DailyActivity AS
SELECT 
    DATE(issue_date) AS day,
    COUNT(*) AS total_transactions
FROM transactions
GROUP BY DATE(issue_date);
