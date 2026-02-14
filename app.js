const pendingTasks = document.getElementById('pendingTasks');
const completedTasks = document.getElementById('completedTasks');

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = createTaskElement(taskText);
    pendingTasks.appendChild(li);
    taskInput.value = '';
}

function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.textContent = taskText;

    const buttonsDiv = document.createElement('div');
    buttonsDiv.classList.add('task-buttons');

    const completeBtn = document.createElement('button');
    completeBtn.textContent = "Complete";
    completeBtn.classList.add('complete');
    completeBtn.onclick = () => markComplete(li);

    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.classList.add('edit');
    editBtn.onclick = () => editTask(li);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add('delete');
    deleteBtn.onclick = () => deleteTask(li);

    buttonsDiv.appendChild(completeBtn);
    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(deleteBtn);
    
    li.appendChild(buttonsDiv);

    return li;
}

function markComplete(taskItem) {
    taskItem.classList.add('completed');
    completedTasks.appendChild(taskItem);
    taskItem.querySelector('.complete').remove();
}

function editTask(taskItem) {
    const newTask = prompt("Edit your task:", taskItem.firstChild.textContent);
    if (newTask !== null && newTask.trim() !== "") {
        taskItem.firstChild.textContent = newTask.trim();
    }
}

function deleteTask(taskItem) {
    taskItem.remove();
}
