const onPageLoad = () => {

    drawNewTask('Implementar tela de listagem de tarefas', 'frontend');
    drawNewTask('Criar endpoint para cadastro de tarefas', 'backend');
    drawNewTask('Criar protótipo da tela de tarefas', 'ux');

    const taskList = document.querySelectorAll('.task-item');
    setTaskCompleted(taskList[2], true);

    updateCounter();
};

const handleAddTask = () => {
    const inputs = document.querySelectorAll('.task-form input');
    const description = inputs[0].value.trim();
    const tag = inputs[1].value.trim();
    
    if (description && tag) {
        drawNewTask(description, tag);
        
        inputs[0].value = '';
        inputs[1].value = '';
        
        inputs[0].focus();
    }
};

const drawNewTask = (description, tag) => {
    const taskItem = document.createElement('div');
    taskItem.className = `task-item`;
    
    taskItem.innerHTML = `
        <div class="task-content">
            <h3 class="task-name">${description}</h3>
            <span class="task-tag">${tag}</span>
            <span class="date">Criado em: ${new Date().toLocaleDateString('pt-BR')}</span>
        </div>
        <button class="complete-btn">Concluir</button>
    `;

    const completeBtn = taskItem.querySelector('.complete-btn');
    completeBtn.addEventListener('click', () => {
        const isCompleted = taskItem.classList.contains('completed');
        setTaskCompleted(taskItem, !isCompleted);
    });

    document.querySelector('.tasks-list').appendChild(taskItem);
}

const completeTask = (taskItem) => {
    taskItem.classList.add('completed');
    taskItem.querySelector('.complete-btn').textContent = '✓';
};

const undoCompleteTask = (taskItem) => {
    taskItem.classList.remove('completed');
    taskItem.querySelector('.complete-btn').textContent = 'Concluir';
}

const setTaskCompleted = (taskItem, status) => {
    status ? completeTask(taskItem) : undoCompleteTask(taskItem);
    
    updateCounter();
};

const updateCounter = () => {
    const completedTasks = document.querySelectorAll('.task-item.completed');
    document.querySelector('#tasks-completed').textContent = completedTasks.length;
};

document.addEventListener('DOMContentLoaded', onPageLoad);