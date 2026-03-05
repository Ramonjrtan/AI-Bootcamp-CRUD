const taskForm = document.getElementById('taskForm');
const tableBody = document.getElementById('taskTableBody');

// 1. Function to fetch and display tasks
async function loadTasks() {
    const res = await fetch('/tasks');
    const tasks = await res.json();
    
    tableBody.innerHTML = ''; // Clear the table

    tasks.forEach(task => {
        const tr = document.createElement('tr');
        // Apply the 'Done' class if status is 'Done'
        tr.className = task.status === 'Done' ? 'Done' : '';
        
        // Inside your tasks.forEach loop in script.js
        tr.innerHTML = `
            <td><strong>${task.title}</strong></td>
            <td>${task.description || ''}</td>
            <td>${task.status}</td>
            <td>
                <button onclick="toggleTask(${task.id}, '${task.status}')">Toggle Status</button>
                <button onclick="editTask(${task.id}, '${task.title}', '${task.description}')">Edit</button>
                <button onclick="deleteTask(${task.id})" style="color: red;">Delete</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// 2. Add a task
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('desc').value;

    await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
    });

    taskForm.reset();
    loadTasks(); // Immediately refresh the table
});

// 3. Update task status (Attached to window so HTML can see it)
window.toggleTask = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Done' : 'Pending';
    await fetch(`/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
    });
    loadTasks();
};

window.editTask = async (id, currentTitle, currentDesc) => {
    const newTitle = prompt("Edit Task Title:", currentTitle);
    if (newTitle === null) return; // User cancelled

    const newDesc = prompt("Edit Description:", currentDesc);
    
    await fetch(`/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            title: newTitle, 
            description: newDesc 
        })
    });
    loadTasks();
};

// 4. Delete task
window.deleteTask = async (id) => {
    if (confirm('Are you sure you want to delete this task?')) {
        await fetch(`/tasks/${id}`, { method: 'DELETE' });
        loadTasks();
    }
};

// Initial load on page startup
loadTasks();