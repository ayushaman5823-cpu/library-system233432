-- ----------------------------------------------------
-- DCL: Data Control Language & Security Roles
-- ----------------------------------------------------

-- 1. Create Application API User (Used by JDBC / Servlets)
-- This user has restricted privileges. It cannot drop tables or alter schemas.
CREATE USER IF NOT EXISTS 'lib_app_user'@'localhost' IDENTIFIED BY 'appSecret123';

GRANT SELECT, INSERT, UPDATE, DELETE ON library_db.* TO 'lib_app_user'@'localhost';
GRANT EXECUTE ON library_db.* TO 'lib_app_user'@'localhost';

-- 2. Create Administrator User
-- This user is meant for database administrators (DBAs) to manage the schema directly.
CREATE USER IF NOT EXISTS 'lib_admin_user'@'localhost' IDENTIFIED BY 'adminSecret123';

GRANT ALL PRIVILEGES ON library_db.* TO 'lib_admin_user'@'localhost' WITH GRANT OPTION;

-- 3. Apply the new privilege tables
FLUSH PRIVILEGES;
