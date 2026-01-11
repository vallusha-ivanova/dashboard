import UIComponent from './UIComponent.js';

/**
 * Виджет для отображения статистики системы
 */
export default class SystemStatsWidget extends UIComponent {
    constructor(config = {}) {
        super({
            id: config.id,
            title: config.title || 'Статистика системы',
            icon: 'fas fa-chart-line',
            type: 'stats'
        });
        
        // Данные статистики
        this.statsData = config.statsData || null;
        
        // Состояние виджета
        this.isLoading = false;
    }

    /**
     * Создает DOM-элемент виджета
     */
    render() {
        // Вызываем родительский метод render для создания базовой структуры
        super.render();
        
        // Создаем контент виджета
        this.contentElement.innerHTML = '';
        
        // Если данные статистики уже есть, отображаем их
        if (this.statsData) {
            this.renderStatsData();
        } else {
            // Иначе показываем состояние загрузки и загружаем данные
            this.showLoading();
            this.generateStatsData();
        }
        
        return this.element;
    }

    /**
     * Генерирует данные статистики
     */
    generateStatsData() {
        this.isLoading = true;
        
        // Генерируем случайные данные для демонстрации
        setTimeout(() => {
            this.statsData = {
                cpuUsage: Math.floor(Math.random() * 100),
                memoryUsage: Math.floor(Math.random() * 100),
                diskUsage: Math.floor(30 + Math.random() * 70),
                networkActivity: Math.floor(Math.random() * 100),
                activeUsers: Math.floor(Math.random() * 1000),
                responseTime: Math.floor(Math.random() * 100),
                uptime: Math.floor(Math.random() * 720),
                lastUpdated: new Date().toLocaleTimeString('ru-RU')
            };
            
            // Обновляем отображение
            this.updateContent();
        }, 500);
    }

    /**
     * Показывает состояние загрузки
     */
    showLoading() {
        this.contentElement.innerHTML = `
            <div class="stats-loading">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Загрузка статистики системы...</p>
            </div>
        `;
    }

    /**
     * Отрисовывает данные статистики
     */
    renderStatsData() {
        this.contentElement.innerHTML = `
            <div class="stats-content">
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #e74c3c;">
                            <i class="fas fa-microchip"></i>
                        </div>
                        <div class="stat-value">${this.statsData.cpuUsage}%</div>
                        <div class="stat-label">Загрузка CPU</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #3498db;">
                            <i class="fas fa-memory"></i>
                        </div>
                        <div class="stat-value">${this.statsData.memoryUsage}%</div>
                        <div class="stat-label">Использование памяти</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #2ecc71;">
                            <i class="fas fa-hdd"></i>
                        </div>
                        <div class="stat-value">${this.statsData.diskUsage}%</div>
                        <div class="stat-label">Заполнение диска</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #9b59b6;">
                            <i class="fas fa-network-wired"></i>
                        </div>
                        <div class="stat-value">${this.statsData.networkActivity}%</div>
                        <div class="stat-label">Сетевая активность</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #f39c12;">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-value">${this.statsData.activeUsers}</div>
                        <div class="stat-label">Активные пользователи</div>
                    </div>
                    
                    <div class="stat-item">
                        <div class="stat-icon" style="color: #1abc9c;">
                            <i class="fas fa-bolt"></i>
                        </div>
                        <div class="stat-value">${this.statsData.responseTime}мс</div>
                        <div class="stat-label">Время ответа</div>
                    </div>
                </div>
                
                <div class="stats-footer" style="margin-top: 20px; text-align: center; color: #7f8c8d; font-size: 0.9rem;">
                    <i class="fas fa-clock"></i> Обновлено: ${this.statsData.lastUpdated} | 
                    <i class="fas fa-server"></i> Аптайм: ${this.statsData.uptime} ч
                </div>
            </div>
        `;
    }

    /**
     * Обновляет контент виджета
     */
    updateContent() {
        this.isLoading = false;
        
        if (this.statsData) {
            this.renderStatsData();
        } else {
            this.showLoading();
            this.generateStatsData();
        }
    }
}