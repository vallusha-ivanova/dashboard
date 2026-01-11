/**
 * Главный файл приложения
 */

// Импортируем классы
import Dashboard from './js/Dashboard.js';

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    // Создаем экземпляр панели
    const dashboard = new Dashboard('dashboard');
    
    // Находим кнопки управления
    const addTodoBtn = document.getElementById('add-todo');
    const addQuoteBtn = document.getElementById('add-quote');
    const addWeatherBtn = document.getElementById('add-weather');
    const addStatsBtn = document.getElementById('add-stats');
    const clearAllBtn = document.getElementById('clear-all');
    
    // Добавляем обработчики событий для кнопок
    addTodoBtn.addEventListener('click', () => {
        dashboard.addWidget('todo');
    });
    
    addQuoteBtn.addEventListener('click', () => {
        dashboard.addWidget('quote');
    });
    
    addWeatherBtn.addEventListener('click', () => {
        dashboard.addWidget('weather');
    });
    
    addStatsBtn.addEventListener('click', () => {
        dashboard.addWidget('stats');
    });
    
    clearAllBtn.addEventListener('click', () => {
        if (dashboard.getWidgetCount() > 0) {
            if (confirm('Вы уверены, что хотите удалить все виджеты?')) {
                dashboard.removeAllWidgets();
            }
        } else {
            alert('На панели нет виджетов для удаления');
        }
    });
    
    // Автоматически добавляем несколько виджетов при загрузке для демонстрации
    setTimeout(() => {
        if (dashboard.getWidgetCount() === 0) {
            dashboard.addWidget('todo');
            dashboard.addWidget('quote');
            dashboard.addWidget('weather');
            dashboard.addWidget('stats');
        }
    }, 100);
    
    // Добавляем информацию о версии в консоль
    console.log('Панель управления UI-компонентами загружена');
    console.log('Используются API: OpenWeatherMap и Advice Slip');
});