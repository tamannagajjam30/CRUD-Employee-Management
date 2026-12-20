
const API_URL = 'http://localhost:5000/api/employees';

// Get HTML elements
const employeeForm = document.getElementById('employeeForm');
const employeeTable = document.getElementById('employeeTable');
const totalEmployees = document.getElementById('totalEmployees');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const formTitle = document.getElementById('formTitle');
const submitButton = document.getElementById('submitButton');
const cancelButton = document.getElementById('cancelButton');
const statusMessage = document.getElementById('statusMessage');

// Store employee records
let employees = [];

// Convert database date into Indian date format
function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'Asia/Kolkata'
    }).format(new Date(date));
}

// Convert date for HTML date input
function formatDateForInput(date) {
    return new Intl.DateTimeFormat('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'Asia/Kolkata'
    }).format(new Date(date));
}

// Display status messages
function showMessage(message) {
    statusMessage.textContent = message;
}

// GET: Fetch all employees
async function loadEmployees() {
    showMessage('Loading employees...');

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Unable to load employees.');
        }

        employees = await response.json();

        displayEmployees(employees);

        totalEmployees.textContent = employees.length;

        showMessage(
            employees.length === 0
                ? 'No employees found.'
                : 'Employee records loaded successfully.'
        );

    } catch (error) {
        showMessage(error.message);
    }
}

// Display employees in the table
function displayEmployees(employeeList) {
    employeeTable.innerHTML = '';

    if (employeeList.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 7;
        cell.textContent = 'No employees found.';
        row.appendChild(cell);
        employeeTable.appendChild(row);

        return;
    }

    employeeList.forEach(employee => {
        const row = document.createElement('tr');

        const values = [
            employee.id,
            employee.name,
            employee.department,
            employee.role,
            '₹' + Number(employee.salary).toLocaleString('en-IN'),
            formatDate(employee.join_date)
        ];

        values.forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Create action buttons
        const actionCell = document.createElement('td');

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'edit-btn';
        editButton.dataset.id = employee.id;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';
        deleteButton.dataset.id = employee.id;

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        employeeTable.appendChild(row);
    });
}

// CREATE and UPDATE: Submit employee form
employeeForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const employeeId = document.getElementById('employeeId').value;

    const employeeData = {
        name: document.getElementById('name').value.trim(),
        department: document.getElementById('department').value.trim(),
        role: document.getElementById('role').value.trim(),
        salary: Number(document.getElementById('salary').value),
        join_date: document.getElementById('join_date').value
    };

   if (
    !employeeData.name ||
    !employeeData.department ||
    !employeeData.role ||
    !employeeData.join_date ||
    !Number.isFinite(employeeData.salary) ||
    employeeData.salary < 0
) {
    showMessage('Please enter valid employee details.');
    return;
}

if (
    employeeData.name.length < 2 ||
    employeeData.department.length < 2 ||
    employeeData.role.length < 2
) {
    showMessage('Name, department and role must contain at least 2 characters.');
    return;
}

if (new Date(employeeData.join_date) > new Date()) {
    showMessage('Joining date cannot be in the future.');
    return;
}

    const isEditing = employeeId !== '';

    const url = isEditing
        ? `${API_URL}/${employeeId}`
        : API_URL;

    const method = isEditing ? 'PUT' : 'POST';

    submitButton.disabled = true;
    showMessage(isEditing ? 'Updating employee...' : 'Adding employee...');

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employeeData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || result.error || 'Something went wrong.');
        }

        showMessage(result.message);

        employeeForm.reset();
        resetForm();

        await loadEmployees();

    } catch (error) {
        showMessage(error.message);
    } finally {
        submitButton.disabled = false;
    }
});

// EDIT: Fill form with existing employee details

formTitle.textContent = 'Edit Employee';
submitButton.textContent = 'Update Employee';
cancelButton.hidden = false;
employeeTable.addEventListener('click', function(event) {
    const employeeId = event.target.dataset.id;

    if (!employeeId) {
        return;
    }

    const employee = employees.find(
        item => String(item.id) === employeeId
    );

    if (!employee) {
        return;
    }

    if (event.target.classList.contains('edit-btn')) {
        document.getElementById('employeeId').value = employee.id;
        document.getElementById('name').value = employee.name;
        document.getElementById('department').value = employee.department;
        document.getElementById('role').value = employee.role;
        document.getElementById('salary').value = employee.salary;
        document.getElementById('join_date').value =
            formatDateForInput(employee.join_date);

        formTitle.textContent = 'Edit Employee';
        submitButton.textContent = 'Update Employee';
        cancelButton.hidden = false;

        employeeForm.scrollIntoView({
            behavior: 'smooth'
        });
    }

    // DELETE: Remove employee
    if (event.target.classList.contains('delete-btn')) {
        deleteEmployee(employee.id);
    }
});

// DELETE: Send delete request to backend
async function deleteEmployee(id) {
    const confirmDelete = confirm(
        'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Unable to delete employee.');
        }

        showMessage(result.message);

        await loadEmployees();

    } catch (error) {
        showMessage(error.message);
    }
}

// Cancel editing
cancelButton.addEventListener('click', function() {
    employeeForm.reset();
    resetForm();
    showMessage('Editing cancelled.');
});

// Reset form to Add Employee mode
function resetForm() {
    document.getElementById('employeeId').value = '';

    formTitle.textContent = 'Add New Employee';
    submitButton.textContent = 'Add Employee';
    cancelButton.hidden = true;
}

// SEARCH: Search employees
searchInput.addEventListener('input', function() {
    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredEmployees = employees.filter(employee => {
        return (
            employee.name.toLowerCase().includes(searchValue) ||
            employee.department.toLowerCase().includes(searchValue) ||
            employee.role.toLowerCase().includes(searchValue)
        );
    });

    displayEmployees(filteredEmployees);
});
function filterAndSortEmployees() {
    const searchValue = searchInput.value.toLowerCase().trim();

    let filteredEmployees = employees.filter(employee => {
        return (
            employee.name.toLowerCase().includes(searchValue) ||
            employee.department.toLowerCase().includes(searchValue) ||
            employee.role.toLowerCase().includes(searchValue)
        );
    });

    const sortValue = sortSelect.value;

    if (sortValue === 'name') {
        filteredEmployees.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortValue === 'salary') {
        filteredEmployees.sort((a, b) =>
            Number(a.salary) - Number(b.salary)
        );
    }

    if (sortValue === 'date') {
        filteredEmployees.sort((a, b) =>
            new Date(b.join_date) - new Date(a.join_date)
        );
    }

    displayEmployees(filteredEmployees);
}

searchInput.addEventListener('input', filterAndSortEmployees);

sortSelect.addEventListener('change', filterAndSortEmployees);

// Load employees when website opens
loadEmployees();

