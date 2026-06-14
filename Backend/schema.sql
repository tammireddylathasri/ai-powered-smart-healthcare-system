CREATE DATABASE IF NOT EXISTS smart_healthcare;
USE smart_healthcare;

CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Doctors (
  doctor_id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_name VARCHAR(120) NOT NULL,
  specialization VARCHAR(100) NOT NULL,
  availability VARCHAR(100) NOT NULL DEFAULT 'Mon-Sat, 9:00 AM - 5:00 PM',
  experience INT NOT NULL,
  hospital VARCHAR(160) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  city VARCHAR(100) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  UNIQUE KEY unique_doctor_phone (phone),
  INDEX idx_specialization (specialization)
);

CREATE TABLE IF NOT EXISTS Appointments (
  appointment_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  doctor_id INT NOT NULL,
  appointment_date DATETIME NOT NULL,
  status ENUM('Booked', 'Cancelled') NOT NULL DEFAULT 'Booked',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES Doctors(doctor_id) ON DELETE CASCADE
);

INSERT IGNORE INTO Doctors (doctor_name, specialization, availability, experience, hospital, rating, city, phone) VALUES
('Dr. Rajesh Kumar', 'Cardiologist', 'Mon-Fri, 10:00 AM - 4:00 PM', 14, 'Apollo Heart Centre', 4.8, 'Hyderabad', '+91 98765 10001'),
('Dr. Priya Sharma', 'Cardiologist', 'Tue-Sat, 9:30 AM - 3:30 PM', 11, 'Fortis Hospital', 4.7, 'Delhi', '+91 98765 10002'),
('Dr. Sneha Reddy', 'Dermatologist', 'Mon-Wed-Fri, 11:00 AM - 5:00 PM', 9, 'SkinCare Clinic', 4.6, 'Hyderabad', '+91 98765 10003'),
('Dr. Arjun Rao', 'General Physician', 'Mon-Sat, 9:00 AM - 1:00 PM', 8, 'City Health Clinic', 4.5, 'Bengaluru', '+91 98765 10004'),
('Dr. Kiran Patel', 'Orthopedic', 'Wed-Sat, 10:00 AM - 6:00 PM', 16, 'Bone and Joint Hospital', 4.8, 'Ahmedabad', '+91 98765 10005'),
('Dr. Anitha', 'ENT Specialist', 'Mon-Fri, 2:00 PM - 7:00 PM', 10, 'Hearing and ENT Centre', 4.6, 'Chennai', '+91 98765 10006'),
('Dr. Vivek Reddy', 'Gastroenterologist', 'Tue-Thu-Sat, 10:30 AM - 4:30 PM', 13, 'Digestive Care Hospital', 4.7, 'Hyderabad', '+91 98765 10007');
