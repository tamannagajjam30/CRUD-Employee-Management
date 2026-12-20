# CRUD Employee Management System

# Project Objective

The CRUD Employee Management System is a web-based application designed to manage employee information. It allows users to add, view, update, delete, search, and sort employee records.

# Tech Stack

Frontend: HTML5, CSS3, JavaScript

Backend: Node.js, Express.js

Database: MySQL

Database Driver: MySQL2

API Testing: REST Client (VS Code extension)

# Features Implemented

Add new employee details.

View all employee records.

Update existing employee information.

Delete employee records with confirmation.

Search employees by name, department, and role.

Sort employees by name, salary, and joining date.

Form validation.

Responsive user interface.

REST API integration with MySQL database.

# Folder Structure

CRUD-Employee-Management/

    frontend/
        index.html
        style.css
        script.js

    backend/
        server.js
        db.js
        routes/
            employees.js

    database/
        employee.sql

    screenshots/
        add_employee.png
        edit_or_delete_employee.png
        employee_dashboard.png
        employee_details.png
        employee_mobileview.png
        sort_employees.png
        update-employee.png

    api-test.http
    .env
    .gitignore
    package.json
    package-lock.json
    README.md

    

# Setup and Run Instructions

1. Clone or download this repository.

2. Open the project folder in VS Code.

3. Install the required dependencies:

    npm install

4. Create a MySQL database using the database/employee.sql file.

5. Configure your .env file with your MySQL credentials.

6. Start the backend server:

    npx nodemon backend/server.js

7. Open frontend/index.html using VS Code Live Server.

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add an employee |
| PUT | /api/employees/:id | Update an employee |
| DELETE | /api/employees/:id | Delete an employee |



# Author
 Tamanna Gajjam

B.Tech – Computer Science and Engineering
