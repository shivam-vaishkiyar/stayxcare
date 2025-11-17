CREATE DATABASE campus_service;

USE campus_service;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('student','staff','provider','admin') NOT NULL
);

-- Complaints table
CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    problem_text TEXT,
    location VARCHAR(100),
    urgency ENUM('Low','Medium','High'),
    status ENUM('Pending','In Progress','Completed') DEFAULT 'Pending',
    provider_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
