DELIMITER //

CREATE FUNCTION fn_CalculateFine(p_due_date DATE, p_return_date DATE) 
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_days_overdue INT;
    DECLARE v_fine_rate DECIMAL(10,2) DEFAULT 10.00;
    
    SET v_days_overdue = DATEDIFF(p_return_date, p_due_date);
    
    IF v_days_overdue > 0 THEN
        RETURN v_days_overdue * v_fine_rate;
    ELSE
        RETURN 0.00;
    END IF;
END //

CREATE PROCEDURE sp_IssueBook(
    IN p_transaction_id VARCHAR(50), 
    IN p_user_id VARCHAR(50), 
    IN p_book_id VARCHAR(50), 
    IN p_issue_date DATE, 
    IN p_due_date DATE
)
BEGIN
    DECLARE v_available_copies INT;
    DECLARE EXIT HANDLER FOR SQLEXCEPTION 
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    
    SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;
    START TRANSACTION;
    SAVEPOINT before_issue;
    
    SELECT qty_available INTO v_available_copies FROM books WHERE id = p_book_id FOR UPDATE;
    
    IF v_available_copies > 0 THEN
        INSERT INTO transactions (id, book_id, user_id, type, issue_date, due_date, status)
        VALUES (p_transaction_id, p_book_id, p_user_id, 'Issue', p_issue_date, p_due_date, 'Active');
        
        COMMIT;
    ELSE
        ROLLBACK TO before_issue;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Book is out of stock.';
    END IF;
END //

CREATE PROCEDURE sp_ReturnBook(
    IN p_transaction_id VARCHAR(50),
    IN p_return_date DATE
)
BEGIN
    DECLARE v_due_date DATE;
    DECLARE v_fine DECIMAL(10,2);
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION 
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    
    SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;
    START TRANSACTION;
    
    SELECT due_date INTO v_due_date FROM transactions WHERE id = p_transaction_id FOR UPDATE;
    
    -- Calculate fine using our brand new UDF
    SET v_fine = fn_CalculateFine(v_due_date, p_return_date);
    
    UPDATE transactions 
    SET return_date = p_return_date, 
        fine_amount = v_fine, 
        status = 'Completed',
        type = 'Return'
    WHERE id = p_transaction_id;
    
    COMMIT;
END //

DELIMITER ;
