document.addEventListener('DOMContentLoaded', () => {
    const inputTodo = document.getElementById('inputTodo')
    const addTaskButton = document.getElementById('addTask')
    const todoList = document.getElementById('listItems')


    const addTodoItem = () => {
        const inputValue = inputTodo.value.trim()
        console.log(inputValue)
        if (inputValue !== '') {
            const listItem = document.createElement('li')
            listItem.innerHTML = `
            <span>${inputValue}</span>
            <button class="complete-button">Complete</button>
            <button class="delete-button">Delete</button>
            `;
            todoList.appendChild(listItem);
            inputTodo.value = '';

            listItem.querySelector('.complete-button').addEventListener('click', () => {
                listItem.classList.toggle('completed');
            });

            listItem.querySelector('.delete-button').addEventListener('click', () => {
                todoList.removeChild(listItem);
            });
        }

    };
    addTaskButton.addEventListener('click', addTodoItem);

    inputTodo.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTodoItem();
        }
    });

});
