/**
 * Базовый класс для всех UI-компонентов (виджетов)
 */
export default class UIComponent {
    constructor(config = {}) {
        this.id = config.id || `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        this.title = config.title || 'Виджет';
        this.icon = config.icon || 'fas fa-cube';
        this.type = config.type || 'base';
        
        // DOM элементы
        this.element = null;
        this.contentElement = null;
        
        // Состояние виджета
        this.isMinimized = false;
        this.originalHeight = null;
    }

    /**
     * Создает DOM-элемент виджета
     * @returns {HTMLElement} DOM-элемент виджета
     */
    render() {
        // Создаем обертку виджета
        this.element = document.createElement('div');
        this.element.className = 'widget';
        this.element.id = this.id;
        this.element.dataset.type = this.type;
        
        // Создаем заголовок виджета
        const header = document.createElement('div');
        header.className = 'widget-header';
        
        const title = document.createElement('div');
        title.className = 'widget-title';
        title.innerHTML = `<i class="${this.icon}"></i>${this.title}`;
        
        const controls = document.createElement('div');
        controls.className = 'widget-controls';
        
        // Кнопка сворачивания/разворачивания
        const minimizeBtn = document.createElement('button');
        minimizeBtn.className = 'widget-btn minimize-btn';
        minimizeBtn.innerHTML = '<i class="fas fa-minus"></i>';
        minimizeBtn.title = 'Свернуть/развернуть';
        minimizeBtn.addEventListener('click', () => this.toggleMinimize());
        
        // Кнопка закрытия
        const closeBtn = document.createElement('button');
        closeBtn.className = 'widget-btn close-btn';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.title = 'Закрыть виджет';
        closeBtn.addEventListener('click', () => this.destroy());
        
        controls.appendChild(minimizeBtn);
        controls.appendChild(closeBtn);
        
        header.appendChild(title);
        header.appendChild(controls);
        
        // Создаем контент виджета
        this.contentElement = document.createElement('div');
        this.contentElement.className = 'widget-content';
        
        // Собираем виджет
        this.element.appendChild(header);
        this.element.appendChild(this.contentElement);
        
        return this.element;
    }

    /**
     * Сворачивает/разворачивает виджет
     */
    toggleMinimize() {
        if (!this.isMinimized) {
            // Сохраняем оригинальную высоту
            this.originalHeight = this.contentElement.scrollHeight;
            // Сворачиваем
            this.contentElement.style.maxHeight = '0';
            this.contentElement.style.overflow = 'hidden';
            this.contentElement.style.padding = '0 20px';
            this.isMinimized = true;
        } else {
            // Разворачиваем
            this.contentElement.style.maxHeight = `${this.originalHeight}px`;
            this.contentElement.style.padding = '20px';
            setTimeout(() => {
                this.contentElement.style.maxHeight = 'none';
                this.contentElement.style.overflow = 'visible';
            }, 300);
            this.isMinimized = false;
        }
    }

    /**
     * Удаляет виджет из DOM и очищает ресурсы
     */
    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
        
        // Оповещаем о удалении виджета (событие для Dashboard)
        const event = new CustomEvent('widgetDestroyed', { 
            detail: { widgetId: this.id } 
        });
        document.dispatchEvent(event);
    }

    /**
     * Обновляет контент виджета (должен быть переопределен в дочерних классах)
     */
    updateContent() {
        // Базовый метод, должен быть переопределен
        console.log('updateContent should be implemented in child class');
    }
}