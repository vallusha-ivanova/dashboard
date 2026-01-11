/**
 * Класс для управления панелью виджетов
 */

// Импортируем все классы виджетов в начале
import ToDoWidget from './ToDoWidget.js';
import QuoteWidget from './QuoteWidget.js';
import WeatherWidget from './WeatherWidget.js';
import SystemStatsWidget from './SystemStatsWidget.js';

export default class Dashboard {
    constructor(containerId) {
        // Контейнер для виджетов
        this.container = document.getElementById(containerId);
        
        // Массив активных виджетов
        this.widgets = [];
        
        // Счетчик для генерации уникальных ID
        this.widgetCounter = {
            todo: 0,
            quote: 0,
            weather: 0,
            stats: 0
        };
        
        // Классы виджетов
        this.widgetClasses = {
            todo: ToDoWidget,
            quote: QuoteWidget,
            weather: WeatherWidget,
            stats: SystemStatsWidget
        };
        
        // Инициализация
        this.init();
    }

    /**
     * Инициализация панели
     */
    init() {
        // Обработчик события удаления виджета
        document.addEventListener('widgetDestroyed', (event) => {
            this.removeWidget(event.detail.widgetId);
        });
        
        // Обновляем состояние панели
        this.updateEmptyState();
    }

    /**
     * Добавляет виджет указанного типа
     */
    addWidget(widgetType, config = {}) {
        let widget;
        
        // Увеличиваем счетчик для данного типа виджета
        this.widgetCounter[widgetType]++;
        
        // Создаем виджет в зависимости от типа
        switch (widgetType) {
            case 'todo':
                widget = this.createToDoWidget(config);
                break;
            case 'quote':
                widget = this.createQuoteWidget(config);
                break;
            case 'weather':
                widget = this.createWeatherWidget(config);
                break;
            case 'stats':
                widget = this.createStatsWidget(config);
                break;
            default:
                console.error(`Неизвестный тип виджета: ${widgetType}`);
                return null;
        }
        
        // Добавляем виджет в массив
        this.widgets.push(widget);
        
        // Отрисовываем виджет в контейнере
        const widgetElement = widget.render();
        this.container.appendChild(widgetElement);
        
        // Обновляем состояние панели
        this.updateEmptyState();
        
        return widget;
    }

    /**
     * Создает виджет списка дел
     */
    createToDoWidget(config) {
        const defaultConfig = {
            id: `todo-${this.widgetCounter.todo}`,
            title: `Список дел ${this.widgetCounter.todo}`,
            tasks: [
                { id: 1, text: 'Изучить JavaScript', completed: true },
                { id: 2, text: 'Создать панель виджетов', completed: true },
                { id: 3, text: 'Добавить новые виджеты', completed: false }
            ]
        };
        
        return new this.widgetClasses.todo({
            ...defaultConfig,
            ...config
        });
    }

    /**
     * Создает виджет цитат
     */
    createQuoteWidget(config) {
        const defaultConfig = {
            id: `quote-${this.widgetCounter.quote}`,
            title: `Цитата ${this.widgetCounter.quote}`
        };
        
        return new this.widgetClasses.quote({
            ...defaultConfig,
            ...config
        });
    }

    /**
     * Создает виджет погоды
     */
    createWeatherWidget(config) {
        const locations = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        
        const defaultConfig = {
            id: `weather-${this.widgetCounter.weather}`,
            title: `Погода в ${randomLocation}`,
            location: randomLocation
        };
        
        return new this.widgetClasses.weather({
            ...defaultConfig,
            ...config
        });
    }

    /**
     * Создает виджет статистики системы
     */
    createStatsWidget(config) {
        const defaultConfig = {
            id: `stats-${this.widgetCounter.stats}`,
            title: `Статистика системы ${this.widgetCounter.stats}`
        };
        
        return new this.widgetClasses.stats({
            ...defaultConfig,
            ...config
        });
    }

    /**
     * Удаляет виджет по ID
     */
    removeWidget(widgetId) {
        // Находим индекс виджета в массиве
        const widgetIndex = this.widgets.findIndex(widget => widget.id === widgetId);
        
        if (widgetIndex !== -1) {
            // Удаляем виджет из массива
            this.widgets.splice(widgetIndex, 1);
            
            // Обновляем состояние панели
            this.updateEmptyState();
            
            console.log(`Виджет ${widgetId} удален`);
        }
    }

    /**
     * Удаляет все виджеты
     */
    removeAllWidgets() {
        // Создаем копию массива, чтобы избежать проблем с итерацией
        const widgetsToRemove = [...this.widgets];
        
        // Удаляем каждый виджет
        widgetsToRemove.forEach(widget => {
            widget.destroy();
        });
        
        // Очищаем массив виджетов
        this.widgets = [];
        
        // Обновляем состояние панели
        this.updateEmptyState();
    }

    /**
     * Обновляет состояние панели (скрывает/показывает сообщение о пустой панели)
     */
    updateEmptyState() {
        const emptyStateElement = document.getElementById('empty-state');
        
        if (emptyStateElement) {
            if (this.widgets.length > 0) {
                emptyStateElement.style.display = 'none';
            } else {
                emptyStateElement.style.display = 'block';
            }
        }
    }

    /**
     * Возвращает количество виджетов на панели
     */
    getWidgetCount() {
        return this.widgets.length;
    }

    /**
     * Возвращает массив виджетов определенного типа
     */
    getWidgetsByType(widgetType) {
        return this.widgets.filter(widget => widget.type === widgetType);
    }
}