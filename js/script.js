const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');


addTaskBtn.addEventListener('click', function() {
    
    
    const taskTextValue = taskInput.value.trim();

    
    if (taskTextValue !== "") {
        
        
        const li = document.createElement('li');
        li.className = 'list-group-item task-item';

        // Create a span to hold the text (makes it easier to strike-through just the text)
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = taskTextValue;

        // Create a div container to hold the toggle and delete buttons
        const buttonGroup = document.createElement('div');

        // Create the Toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = 'Toggle';
        toggleBtn.className = 'btn btn-sm btn-success me-2';
        
        // EventListener to strike through the data
        toggleBtn.addEventListener('click', function() {
            span.classList.toggle('completed-task');
        });

        // Create the Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'btn btn-sm btn-danger';
        
        // EventListener to remove the task
        deleteBtn.addEventListener('click', function() {
            li.remove(); // Uses DOM remove() method
        });

        // --- Assemble and Append Elements ---
        
        // Put buttons inside the button group
        buttonGroup.appendChild(toggleBtn);
        buttonGroup.appendChild(deleteBtn);

        // Put the text and the button group inside the <li>
        li.appendChild(span);
        li.appendChild(buttonGroup);

        // Finally, add the <li> to the <ul>
        taskList.appendChild(li);

        // Clear the input field for the next task
        taskInput.value = "";
        
    } else {
        alert("Please enter a task before clicking add.");
    }
});