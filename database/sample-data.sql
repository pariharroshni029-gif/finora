-- Optional demo rows. Run once, after the application has started and created the tables.
-- The demo user cannot log in: '!' is not a valid password hash.
USE finora;
INSERT INTO users (name, email, password_hash) VALUES ('Demo User', 'demo@finora.invalid', '!');
SET @u = LAST_INSERT_ID();
INSERT INTO transactions (user_id, title, amount, type, category, transaction_date, payment_method) VALUES
 (@u, 'Salary', 85000, 'INCOME', 'SALARY', '2026-12-01', 'BANK_TRANSFER'),
 (@u, 'Grocery store', 2150, 'EXPENSE', 'FOOD', '2026-12-24', 'UPI'),
 (@u, 'Electricity bill', 1840, 'EXPENSE', 'BILLS', '2026-12-21', 'CARD');
INSERT INTO budgets (user_id, category, month_start, limit_amount) VALUES (@u, 'FOOD', '2026-12-01', 11000);
INSERT INTO savings_goals (user_id, name, target_amount, current_amount, target_date) VALUES (@u, 'Emergency fund', 100000, 60000, '2027-06-30');
INSERT INTO notifications (user_id, message) VALUES (@u, 'Welcome to FINORA.');
