CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, cgpa REAL NOT NULL);
INSERT INTO students VALUES (1, 'Asha', 8.5), (2, 'Ravi', 7.2), (3, 'Mira', 8.0);
SELECT id, name, cgpa FROM students WHERE cgpa >= 8 ORDER BY id;
