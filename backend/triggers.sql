DELIMITER //

CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT,
    action VARCHAR(255),
    table_name VARCHAR(50),
    user_id VARCHAR(50),
    action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id, action_time)
) PARTITION BY RANGE (YEAR(action_time)) (
    PARTITION p2026 VALUES LESS THAN (2027),
    PARTITION p2027 VALUES LESS THAN (2028),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);

CREATE TRIGGER trg_AfterBookIssue
AFTER INSERT ON transactions
FOR EACH ROW
BEGIN
    IF NEW.type = 'Issue' THEN
        UPDATE books 
        SET qty_available = qty_available - 1 
        WHERE id = NEW.book_id AND qty_available > 0;
    END IF;
END //

CREATE TRIGGER trg_AfterBookReturn
AFTER UPDATE ON transactions
FOR EACH ROW
BEGIN
    IF OLD.status = 'Active' AND NEW.status = 'Completed' AND NEW.type = 'Return' THEN
        UPDATE books 
        SET qty_available = qty_available + 1 
        WHERE id = NEW.book_id;
    END IF;
END //

CREATE TRIGGER trg_AuditUsers
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    IF OLD.role != NEW.role OR OLD.status != NEW.status THEN
        INSERT INTO audit_logs (action, table_name, user_id) 
        VALUES (CONCAT('User update: Role: ', OLD.role, '->', NEW.role, ', Status: ', OLD.status, '->', NEW.status), 'users', NEW.id);
    END IF;
END //

DELIMITER ;
