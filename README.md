# Student Expense Tracker

A responsive web application that helps students record daily spending, review expenses by category, and understand their spending habits. Expense records are stored locally in the browser, so no account or backend is required.

## Technologies Used

- **HTML5** – structures the application.
- **CSS3** – provides responsive styling and layout.
- **JavaScript (ES6)** – handles form validation, calculations, filtering and deletion.
- **Browser LocalStorage** – saves expense records between visits on the same browser.

## Features

- Add an expense with a name, amount, category and date.
- View total spending, number of transactions and average expense.
- Filter records by category.
- Delete an expense when it is no longer needed.
- Automatically save records in LocalStorage.
- Responsive layout for desktop and mobile screens.

## Project Structure

```text
Student-Expense-Tracker/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to open it in a modern web browser.

No installation, server, database or API key is required.

## How to Use

1. Enter an expense name and amount.
2. Choose a category and date.
3. Select **Add expense**.
4. Review the updated summary and expense list.
5. Use the category filter to narrow the list.
6. Select **Delete** to remove a record.

## Data Storage

The application uses the browser's LocalStorage. Records remain available in the same browser unless its site data is cleared. LocalStorage is browser-specific and is not a cloud backup.

## Future Improvements

- Add a monthly budget limit and warning.
- Display category-wise charts.
- Export expense records as CSV.
- Add user accounts and cloud database support.

## Author

Add your name here.
