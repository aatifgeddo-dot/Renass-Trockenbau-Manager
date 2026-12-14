-- Renass Trockenbau Manager - Database Structure & Queries (SQL)

CREATE TABLE Projects (
    project_id VARCHAR(10) PRIMARY KEY,
    site_name VARCHAR(100),
    area_m2 INT,
    workers_assigned INT,
    status VARCHAR(20),
    budget_eur DECIMAL(10, 2)
);

INSERT INTO Projects VALUES 
('PRJ-101', 'Bürogebäude Hannover', 450, 4, 'Completed', 22500.00),
('PRJ-102', 'Wohnanlage List', 780, 6, 'In Progress', 39000.00),
('PRJ-103', 'Praxis Zentrum', 210, 2, 'Completed', 11200.00),
('PRJ-104', 'Neubau Vahrenheide', 600, 5, 'Planned', 30000.00);

--   Abfrage zur Berechnung der Gesamtflaeche und des Budgets nach Projektstatus
SELECT status, COUNT(*) AS total_projects, SUM(area_m2) AS total_area, SUM(budget_eur) AS total_budget
FROM Projects
GROUP BY status;
