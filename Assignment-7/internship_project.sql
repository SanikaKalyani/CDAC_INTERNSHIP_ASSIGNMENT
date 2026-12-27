drop database if exists course_management_system;
CREATE DATABASE course_management_system;
use course_management_system;

DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS modules;
DROP TABLE IF EXISTS  schedules;
DROP TABLE IF EXISTS  teaching_logs;

CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours DECIMAL(8,2),
    status VARCHAR(30)
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role VARCHAR(30),
    status VARCHAR(30)
);

CREATE TABLE modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2),
    status VARCHAR(30),

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
);

CREATE TABLE schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type VARCHAR(30) NOT NULL,
    topic VARCHAR(255),
    status VARCHAR(30),
    created_by INT NOT NULL,
    created_at TIMESTAMP NULL,

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id),

    FOREIGN KEY (module_id)
        REFERENCES modules(module_id),

    FOREIGN KEY (staff_id)
        REFERENCES users(user_id),

    FOREIGN KEY (created_by)
        REFERENCES users(user_id)
);

CREATE TABLE teaching_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5,2),
    remarks TEXT,
    status VARCHAR(30),
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,

    FOREIGN KEY (schedule_id)
        REFERENCES schedules(schedule_id),

    FOREIGN KEY (staff_id)
        REFERENCES users(user_id),

    FOREIGN KEY (reviewed_by)
        REFERENCES users(user_id)
);

INSERT INTO users
(name, email, password, phone, designation, role, status)
VALUES
('Abhi Pathak', 'priyanka@gmail.com', 'pass123',
 '9876543210', 'Student', 'Student', 'Active'),

('Rahul Patil', 'rahul@gmail.com', 'pass123',
 '9876543211', 'Java Trainer', 'Staff', 'Active'),

('Sneha Sharma', 'sneha@gmail.com', 'pass123',
 '9876543212', 'Python Trainer', 'Staff', 'Active'),

('Admin User', 'admin@gmail.com', 'admin123',
 '9876543213', 'Administrator', 'Admin', 'Active'),

('Amit Kulkarni', 'amit@gmail.com', 'pass123',
 '9876543214', 'Student', 'Student', 'Active');

INSERT INTO courses
(course_name, description, start_date, end_date,
 total_planned_hours, status)
VALUES

('Java Programming',
 'Complete Java programming course',
 '2026-12-01', '2027-03-01',
 120.00, 'Active'),

('Python Programming',
 'Python fundamentals and advanced concepts',
 '2026-12-05', '2027-03-05',
 100.00, 'Active'),

('Web Development',
 'HTML, CSS, JavaScript and Bootstrap',
 '2026-12-10', '2027-04-10',
 150.00, 'Active'),

('Data Science',
 'Introduction to data science and machine learning',
 '2026-11-01', '2027-02-01',
 130.00, 'Inactive');
 
 INSERT INTO modules
(course_id, module_name, description, planned_hours, status)
VALUES

(1, 'Java Basics',
 'Introduction to Java and its features',
 20.00, 'Active'),

(1, 'Object Oriented Programming',
 'Classes, objects, inheritance and polymorphism',
 30.00, 'Active'),

(1, 'Java Collections',
 'List, Set, Map and Collections Framework',
 25.00, 'Active'),

(2, 'Python Basics',
 'Variables, data types and operators',
 20.00, 'Active'),

(2, 'Python Functions',
 'Functions, modules and exception handling',
 25.00, 'Active'),

(3, 'HTML and CSS',
 'Webpage structure and styling',
 30.00, 'Active'),

(3, 'JavaScript',
 'DOM manipulation and JavaScript fundamentals',
 35.00, 'Active'),

(4, 'Machine Learning',
 'Introduction to machine learning algorithms',
 40.00, 'Inactive');
 
 INSERT INTO schedules
(course_id, module_id, staff_id, schedule_date,
 start_time, end_time, session_type, topic,
 status, created_by, created_at)
VALUES

(1, 1, 2, '2026-12-24',
 '09:00:00', '11:00:00',
 'Lecture', 'Introduction to Java',
 'Scheduled', 4, CURRENT_TIMESTAMP),

(1, 2, 2, '2026-12-25',
 '11:00:00', '13:00:00',
 'Practical', 'Classes and Objects',
 'Scheduled', 4, CURRENT_TIMESTAMP),

(1, 3, 2, '2026-12-26',
 '09:00:00', '11:00:00',
 'Lecture', 'Java Collections',
 'Scheduled', 4, CURRENT_TIMESTAMP),

(2, 4, 3, '2026-12-24',
 '14:00:00', '16:00:00',
 'Lecture', 'Python Variables',
 'Scheduled', 4, CURRENT_TIMESTAMP),

(2, 5, 3, '2026-12-25',
 '14:00:00', '16:00:00',
 'Practical', 'Python Functions',
 'Scheduled', 4, CURRENT_TIMESTAMP),

(3, 6, 2, '2026-12-27',
 '10:00:00', '12:00:00',
 'Lecture', 'HTML and CSS Fundamentals',
 'Scheduled', 4, CURRENT_TIMESTAMP);
 
 INSERT INTO teaching_logs
(schedule_id, staff_id, topics_covered,
 actual_start_time, actual_end_time,
 hours_completed, remarks, status,
 reviewed_by, rejection_reason,
 reviewed_at, submitted_at, updated_at)
VALUES

(1, 2, 'Introduction to Java, features and JVM',
 '09:00:00', '11:00:00',
 2.00, 'Session completed successfully',
 'Approved', 4, NULL,
 CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

(2, 2, 'Classes, objects and constructors',
 '11:00:00', '13:00:00',
 2.00, 'Practical session completed',
 'Approved', 4, NULL,
 CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

(3, 2, 'List, Set and Map',
 '09:00:00', '11:00:00',
 2.00, 'Students completed practice exercises',
 'Pending', NULL, NULL,
 NULL, CURRENT_TIMESTAMP, NULL),

(4, 3, 'Variables and Python data types',
 '14:00:00', '16:00:00',
 2.00, 'Session completed',
 'Approved', 4, NULL,
 CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),

(5, 3, 'Functions and function arguments',
 '14:00:00', '16:00:00',
 2.00, 'Session needs improvement',
 'Rejected', 4, 'Incomplete practical explanation',
 CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);