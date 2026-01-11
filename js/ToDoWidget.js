import UIComponent from './UIComponent.js';

/**
 * Виджет для управления списком дел
 */
export default class ToDoWidget extends UIComponent {
    constructor(config = {}) {
        super({
            id: config.id,
            title: config.title || 'Список дел',
            icon: 'fas fa-tasks',
            type: 'todo'
        });
        
        // Список задач
        this.tasks = config.tasks || [];
        
        // DOM элементы
        this.taskListElement = null;
        this.taskInputElement = null;
    }

    /**
     * Создает DOM-элемент виджета
     */
    render() {
        // Вызываем родительский метод render для создания базовой структуры
        super.render();
        
        // Создаем контент виджета
        this.contentElement.innerHTML = '';
        
        // Создаем контейнер для ввода новых задач
        const inputContainer = document.createElement('div');
        inputContainer.className = 'todo-input-container';
        
        this.taskInputElement = document.createElement('input');
        this.taskInputElement.type = 'text';
        this.taskInputElement.className = 'todo-input';
        this.taskInputElement.placeholder = 'Введите новую задачу...';
        
        // Обработчик нажатия Enter для добавления задачи
        this.taskInputElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        
        const addButton = document.createElement('button');
        addButton.className = 'todo-add-btn';
        addButton.textContent = 'Добавить';
        addButton.addEventListener('click', () => this.addTask());
        
        inputContainer.appendChild(this.taskInputElement);
        inputContainer.appendChild(addButton);
        
        // Создаем список задач
        this.taskListElement = document.createElement('ul');
        this.taskListElement.className = 'todo-list';
        
        // Добавляем элементы в контент
        this.contentElement.appendChild(inputContainer);
        this.contentElement.appendChild(this.taskListElement);
        
        // Отрисовываем существующие задачи
        this.renderTasks();
        
        return this.element;
    }

    /**
     * Добавляет новую задачу
     */
    addTask() {
        const taskText = this.taskInputElement.value.trim();
        
        if (taskText === '') {
            return;
        }
        
        // Создаем новую задачу
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        
        // Добавляем задачу в список
        this.tasks.push(newTask);
        
        // Очищаем поле ввода
        this.taskInputElement.value = '';
        
        // Отрисовываем обновленный список
        this.renderTasks();
        
        // Фокусируемся на поле ввода
        this.taskInputElement.focus();
    }

    /**
     * Удаляет задачу по ID
     */
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.renderTasks();
    }

    /**
     * Переключает статус выполнения задачи
     */
    toggleTaskCompletion(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.renderTasks();
        }
    }

    /**
     * Отрисовывает список задач
     */
    renderTasks() {
        // Очищаем список
        this.taskListElement.innerHTML = '';
        
        // Если задач нет, показываем сообщение
        if (this.tasks.length === 0) {
            const emptyMessage = document.createElement('div');
            emptyMessage.className = 'todo-empty';
            emptyMessage.textContent = 'Нет задач. Добавьте первую задачу!';
            this.taskListElement.appendChild(emptyMessage);
            return;
        }
        
        // Отрисовываем каждую задачу
        this.tasks.forEach(task => {
            const taskItem = document.createElement('li');
            taskItem.className = 'todo-item';
            
            const taskContent = document.createElement('div');
            taskContent.className = 'todo-item-content';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'todo-checkbox';
            checkbox.checked = task.completed;
            checkbox.addEventListener('change', () => this.toggleTaskCompletion(task.id));
            
            const taskText = document.createElement('span');
            taskText.className = `todo-text ${task.completed ? 'completed' : ''}`;
            taskText.textContent = task.text;
            
            const deleteButton = document.createElement('button');
            deleteButton.className = 'todo-delete-btn';
            deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
            deleteButton.addEventListener('click', () => this.deleteTask(task.id));
            
            taskContent.appendChild(checkbox);
            taskContent.appendChild(taskText);
            
            taskItem.appendChild(taskContent);
            taskItem.appendChild(deleteButton);
            
            this.taskListElement.appendChild(taskItem);
        });
    }

    /**
     * Обновляет контент виджета
     */
    updateContent() {
        this.renderTasks();
    }
}