# AI-Assisted Task Manager (CRUD)

A lightweight, full-stack Task Manager built to demonstrate AI-assisted development, debugging, and deployment workflows.

## 🚀 The Tech Stack
- **Backend:** Node.js with Express.js
- **Database:** SQLite3 (Persistent file-based storage)
- **Frontend:** Vanilla JS, HTML5, CSS3 (Focus on clean RESTful communication)
- **AI Tools used:** Gemini 1.5 Flash (Architecting, Refactoring, and Debugging)

## 🧠 AI Strategy & Troubleshooting
This project was developed using iterative prompting. A key technical challenge encountered during development was a **Static File Routing mismatch**, resulting in an `Unexpected token '<'` syntax error. 

**The Fix:** Through AI-assisted log analysis, I identified that the Express static middleware was failing to resolve the `public` directory path. I refactored the directory structure and implemented explicit path routing to ensure the browser correctly received JavaScript assets instead of HTML fallbacks.

## 🛠️ Features
- **Create:** Add tasks with titles and descriptions.
- **Read:** Real-time fetching of task list from SQLite.
- **Update:** Toggle task status (Pending/Done) and inline title editing.
- **Delete:** Remove tasks with persistence.

## 📦 Installation & Local Setup
1. Clone the repo: `git clone [Your-Repo-Link]`
2. Install dependencies: `npm install`
3. Run the server: `node server.js`
4. Access at: `http://localhost:3000`

## 🌐 Live Demo
https://asset-manager--ramonjrtan.replit.app