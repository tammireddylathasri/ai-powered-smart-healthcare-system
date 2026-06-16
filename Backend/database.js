const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const connectionUrl = process.env.DATABASE_URL || process.env.MYSQL_URL || process.env.MYSQL_PUBLIC_URL;

function sslConfig(searchParams = new URLSearchParams()) {
  const sslMode = searchParams.get('ssl') || searchParams.get('sslmode');
  const sslEnabled = process.env.DB_SSL === 'true' || sslMode === 'true' || sslMode === 'required';

  return sslEnabled
    ? { ssl: { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' } }
    : {};
}

function configFromUrl(urlValue) {
  const url = new URL(urlValue);

  return {
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, '')),
    connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT || 10000),
    ...sslConfig(url.searchParams)
  };
}

function configFromEnv() {
  return {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT || 10000),
    ...sslConfig()
  };
}

const baseConfig = connectionUrl ? configFromUrl(connectionUrl) : configFromEnv();
const databaseName = baseConfig.database || process.env.DB_NAME || 'smart_healthcare';
const shouldCreateDatabase = !connectionUrl && process.env.DB_CREATE_DATABASE !== 'false';
const serverConfig = shouldCreateDatabase
  ? baseConfig
  : { ...baseConfig, database: databaseName };

const pool = mysql.createPool({
  ...serverConfig,
  database: databaseName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const sampleDoctors = [
  ['Dr. Rajesh Kumar', 'Cardiologist', 'Mon-Fri, 10:00 AM - 4:00 PM', 14, 'Apollo Heart Centre', 4.8, 'Hyderabad', '+91 98765 10001'],
  ['Dr. Priya Sharma', 'Cardiologist', 'Tue-Sat, 9:30 AM - 3:30 PM', 11, 'Fortis Hospital', 4.7, 'Delhi', '+91 98765 10002'],
  ['Dr. Sneha Reddy', 'Dermatologist', 'Mon-Wed-Fri, 11:00 AM - 5:00 PM', 9, 'SkinCare Clinic', 4.6, 'Hyderabad', '+91 98765 10003'],
  ['Dr. Arjun Rao', 'General Physician', 'Mon-Sat, 9:00 AM - 1:00 PM', 8, 'City Health Clinic', 4.5, 'Bengaluru', '+91 98765 10004'],
  ['Dr. Kiran Patel', 'Orthopedic', 'Wed-Sat, 10:00 AM - 6:00 PM', 16, 'Bone and Joint Hospital', 4.8, 'Ahmedabad', '+91 98765 10005'],
  ['Dr. Anitha', 'ENT Specialist', 'Mon-Fri, 2:00 PM - 7:00 PM', 10, 'Hearing and ENT Centre', 4.6, 'Chennai', '+91 98765 10006'],
  ['Dr. Vivek Reddy', 'Gastroenterologist', 'Tue-Thu-Sat, 10:30 AM - 4:30 PM', 13, 'Digestive Care Hospital', 4.7, 'Hyderabad', '+91 98765 10007']
];

async function ensureColumn(connection, tableName, columnName, definition) {
  const [rows] = await connection.query(
    `SELECT COUNT(*) AS total
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [databaseName, tableName, columnName]
  );

  if (rows[0].total === 0) {
    await connection.query(`ALTER TABLE \`${tableName}\` ADD COLUMN ${definition}`);
  }
}

async function initDb() {
  const connection = await mysql.createConnection(serverConfig);
  try {
    if (shouldCreateDatabase) {
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseName}\``);
      await connection.query(`USE \`${databaseName}\``);
    }

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `);

    await connection.query(`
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
      ) ENGINE=InnoDB
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Appointments (
        appointment_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        doctor_id INT NOT NULL,
        appointment_date DATETIME NOT NULL,
        status ENUM('Booked', 'Cancelled') NOT NULL DEFAULT 'Booked',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
        FOREIGN KEY (doctor_id) REFERENCES Doctors(doctor_id) ON DELETE CASCADE
      ) ENGINE=InnoDB
    `);

    await ensureColumn(
      connection,
      'Doctors',
      'availability',
      "availability VARCHAR(100) NOT NULL DEFAULT 'Mon-Sat, 9:00 AM - 5:00 PM' AFTER specialization"
    );

    const [rows] = await connection.query('SELECT COUNT(*) AS total FROM Doctors');
    if (rows[0].total === 0) {
      await connection.query(
        `INSERT INTO Doctors
          (doctor_name, specialization, availability, experience, hospital, rating, city, phone)
         VALUES ?`,
        [sampleDoctors]
      );
    }

    for (const doctor of sampleDoctors) {
      await connection.query(
        `UPDATE Doctors
         SET availability = ?
         WHERE phone = ? AND availability = 'Mon-Sat, 9:00 AM - 5:00 PM'`,
        [doctor[2], doctor[7]]
      );
    }
  } finally {
    await connection.end();
  }
}

module.exports = { pool, initDb };
