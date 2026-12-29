-- Run once as the MySQL root user. Replace CHANGE_ME first.
CREATE DATABASE IF NOT EXISTS finora;
CREATE USER IF NOT EXISTS 'finora'@'localhost' IDENTIFIED BY 'CHANGE_ME';
GRANT ALL PRIVILEGES ON finora.* TO 'finora'@'localhost';
