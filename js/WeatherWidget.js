import UIComponent from './UIComponent.js';

/**
 * Виджет для отображения погоды (использует OpenWeatherMap API)
 */
export default class WeatherWidget extends UIComponent {
    constructor(config = {}) {
        super({
            id: config.id,
            title: config.title || 'Погода',
            icon: 'fas fa-cloud-sun',
            type: 'weather'
        });
        
        // Данные о погоде
        this.weatherData = config.weatherData || null;
        this.location = config.location || 'Москва';
        
        // Состояние виджета
        this.isLoading = false;
        this.hasError = false;
        
        // API ключ для OpenWeatherMap (можно заменить на свой)
        // Внимание: в реальном приложении этот ключ должен храниться на сервере
        this.apiKey = 'b1b15e88fa797225412429c1c50c122a1'; // Это публичный ключ для демо
        this.apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    }

    /**
     * Создает DOM-элемент виджета
     */
    render() {
        // Вызываем родительский метод render для создания базовой структуры
        super.render();
        
        // Создаем контент виджета
        this.contentElement.innerHTML = '';
        
        // Если данные о погоде уже есть, отображаем их
        if (this.weatherData) {
            this.renderWeatherData();
        } else {
            // Иначе показываем состояние загрузки и загружаем данные
            this.showLoading();
            this.fetchWeatherData();
        }
        
        return this.element;
    }

    /**
     * Загружает данные о погоде из API
     */
    async fetchWeatherData() {
        this.isLoading = true;
        this.hasError = false;
        
        try {
            // Формируем URL для запроса
            const url = `${this.apiUrl}?q=${encodeURIComponent(this.location)}&appid=${this.apiKey}&units=metric&lang=ru`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('Не удалось загрузить данные о погоде');
            }
            
            const data = await response.json();
            
            // Сохраняем данные о погоде
            this.weatherData = {
                location: data.name,
                country: data.sys.country,
                temp: Math.round(data.main.temp),
                feelsLike: Math.round(data.main.feels_like),
                humidity: data.main.humidity,
                pressure: Math.round(data.main.pressure * 0.75), // Переводим в мм рт.ст.
                windSpeed: Math.round(data.wind.speed),
                description: data.weather[0].description,
                icon: data.weather[0].icon
            };
            
            // Обновляем отображение
            this.updateContent();
            
        } catch (error) {
            console.error('Ошибка при загрузке погоды:', error);
            this.hasError = true;
            this.showError();
        }
    }

    /**
     * Показывает состояние загрузки
     */
    showLoading() {
        this.contentElement.innerHTML = `
            <div class="weather-loading">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Загрузка данных о погоде...</p>
            </div>
        `;
    }

    /**
     * Показывает сообщение об ошибке
     */
    showError() {
        this.contentElement.innerHTML = `
            <div class="weather-error">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Не удалось загрузить данные о погоде</p>
                <button class="btn btn-primary" id="retry-weather">Повторить попытку</button>
            </div>
        `;
        
        // Добавляем обработчик для кнопки повторной попытки
        const retryButton = this.contentElement.querySelector('#retry-weather');
        if (retryButton) {
            retryButton.addEventListener('click', () => {
                this.fetchWeatherData();
            });
        }
    }

    /**
     * Отрисовывает данные о погоде
     */
    renderWeatherData() {
        // Определяем иконку в зависимости от кода погоды
        const weatherIcon = this.getWeatherIcon(this.weatherData.icon);
        
        this.contentElement.innerHTML = `
            <div class="weather-content">
                <div class="weather-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${this.weatherData.location}, ${this.weatherData.country}</span>
                </div>
                
                <div class="weather-main">
                    <div class="weather-temp">${this.weatherData.temp}°C</div>
                    <div class="weather-icon">${weatherIcon}</div>
                </div>
                
                <div class="weather-description">${this.capitalizeFirstLetter(this.weatherData.description)}</div>
                
                <div class="weather-details">
                    <div class="weather-detail">
                        <i class="fas fa-temperature-low"></i>
                        <span>Ощущается как: ${this.weatherData.feelsLike}°C</span>
                    </div>
                    <div class="weather-detail">
                        <i class="fas fa-tint"></i>
                        <span>Влажность: ${this.weatherData.humidity}%</span>
                    </div>
                    <div class="weather-detail">
                        <i class="fas fa-wind"></i>
                        <span>Ветер: ${this.weatherData.windSpeed} м/с</span>
                    </div>
                    <div class="weather-detail">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>Давление: ${this.weatherData.pressure} мм рт.ст.</span>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Возвращает иконку погоды в зависимости от кода
     */
    getWeatherIcon(iconCode) {
        const iconMap = {
            '01d': '☀️', // clear sky (day)
            '01n': '🌙', // clear sky (night)
            '02d': '⛅', // few clouds (day)
            '02n': '☁️', // few clouds (night)
            '03d': '☁️', // scattered clouds
            '03n': '☁️', // scattered clouds
            '04d': '☁️', // broken clouds
            '04n': '☁️', // broken clouds
            '09d': '🌧️', // shower rain
            '09n': '🌧️', // shower rain
            '10d': '🌦️', // rain (day)
            '10n': '🌧️', // rain (night)
            '11d': '⛈️', // thunderstorm
            '11n': '⛈️', // thunderstorm
            '13d': '❄️', // snow
            '13n': '❄️', // snow
            '50d': '🌫️', // mist
            '50n': '🌫️'  // mist
        };
        
        return iconMap[iconCode] || '☀️';
    }

    /**
     * Делает первую букву строки заглавной
     */
    capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    /**
     * Обновляет контент виджета
     */
    updateContent() {
        this.isLoading = false;
        
        if (this.hasError) {
            this.showError();
        } else if (this.weatherData) {
            this.renderWeatherData();
        } else {
            this.showLoading();
            this.fetchWeatherData();
        }
    }
}