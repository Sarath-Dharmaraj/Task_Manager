# Task Manager

A simple and responsive **Task Management Web Application** built using **React** and **Tailwind CSS**. This project was developed as part of an assessment and demonstrates core frontend concepts such as state management, filtering, sorting, and drag-and-drop interactions.

---

## Features

### Task Management

* **Add Tasks** – Create tasks with title, description, priority, status, and due date.
* **Delete Tasks** – Remove tasks permanently.
* **LocalStorage Persistence** – Tasks are saved in the browser and persist across page reloads.

### Editing (Planned)

* Task editing functionality is planned for future enhancement.

### Filtering

* Filter tasks by **Priority** (Low, Medium, High)
* Filter tasks by **Status** (To-Do, In Progress, Completed)
* Filter tasks by **Due Date**:

  * Overdue
  * Today
  * Upcoming

### Sorting

* **Newest First** – Recently created tasks appear first
* **Oldest First** – Earlier created tasks appear first
* **Closest Due Date** – Tasks nearest to today’s date appear first

### Drag and Drop

* Drag tasks between columns:

  * To-Do → In Progress → Completed
* Task status updates instantly on drop

---

## Tech Stack

* **React** – Component-based UI
* **Tailwind CSS** – Utility-first styling
* **LocalStorage** – Client-side data persistence
* **React Icons** – Icons for UI elements

---

## Installation & Setup

### 1️ Clone the repository

```bash
git clone <your-repo-url>
cd task-manager
```

### 2️ Install dependencies

```bash
npm install
```

### 3️ Start the development server

```bash
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## Project Structure

```
public/
 └── index.html

src/
 ├── assets/          # Images (logo.png, avatar.png, etc.)
 ├── components/      # React components
 │   ├── AddTask.jsx
 │   ├── Header.jsx
 │   ├── SortFilter.jsx
 │   └── TodoPage.jsx
 ├── util/            # Utility functions
 │   └── crud.jsx
 ├── App.js           # Main app logic
 └── index.js         # Entry point
```

---

## Usage

* Click **Create Task** to add a new task
* Use filters and sorting options to organize tasks
* Drag tasks between columns to update their status

---

## Future Enhancements

* Implement task editing
* Add user authentication
* Sync tasks with cloud storage
* Improve drag-and-drop UX with animations

---

## License

This project was created **for assessment and learning purposes** and is **not licensed for commercial use**.

---

## Acknowledgement

Feel free to explore, modify, and build upon this project for **learning or personal use**.

Happy coding 🚀
