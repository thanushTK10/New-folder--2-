-- Example SQL schema for Rishabananthar Clone
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    appointment_date DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id)
);