
# SmartExpense – Personal Expense & Budget Tracker

SmartExpense is a web-based personal finance management application designed to help individuals monitor income, manage expenses, establish budgets, and understand their spending habits.

The application aims to provide a simple, organized, and accessible platform for personal financial management.

## Project Objectives

- Record personal income and expenses.
- Organize financial transactions into categories.
- Monitor monthly spending.
- Establish and manage budgets.
- Visualize financial activity.
- Generate useful financial summaries.

## Technology Stack

- Python
- Flask
- SQLite
- HTML5
- CSS3
- JavaScript
- Chart.js

## Current Development Status

The project is currently in its initial development stage.

The Flask application foundation and welcome page are being established before implementing the database, authentication, transaction management, budgeting, and reporting functionality.

## Project Structure

```text
smart-expense-tracker/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── database/
│   └── .gitkeep
│
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── .gitkeep
│
└── templates/
    └── index.html
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Regalson001/smart-expense-tracker.git
cd smart-expense-tracker
```

### 2. Create a virtual environment

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

Open the following address in your browser:

http://127.0.0.1:5000

## Planned Features

1. User registration and authentication.
2. Personal financial dashboard.
3. Income and expense management.
4. Transaction categorization.
5. Monthly budget management.
6. Spending analytics and charts.
7. Financial reports.
8. CSV transaction export.

## Academic Project

This application is being developed as an individual CS50x 2026 Final Project.

The implementation will demonstrate programming concepts including Python application logic, relational database management, SQL queries, web development, input validation, and software testing.

## Development Philosophy

SmartExpense is being developed incrementally, with emphasis on functionality, maintainability, security, usability, and understanding the underlying implementation.

## License

This project is released under the MIT License.
