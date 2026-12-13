CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  student_code VARCHAR(30) UNIQUE NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  major VARCHAR(100) NOT NULL,
  email VARCHAR(120)
);

INSERT INTO students (student_code, full_name, major, email)
VALUES
  ('STU001', 'Sok Dara', 'Computer Science', 'dara@example.com'),
  ('STU002', 'Chan Bopha', 'Information Systems', 'bopha@example.com')
ON CONFLICT (student_code) DO NOTHING;