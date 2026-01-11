import UIComponent from './UIComponent.js';

/**
 * Виджет для отображения случайных цитат
 */
export default class QuoteWidget extends UIComponent {
    constructor(config = {}) {
        super({
            id: config.id,
            title: config.title || 'Цитата дня',
            icon: 'fas fa-quote-right',
            type: 'quote'
        });
        
        // Текущая цитата
        this.currentQuote = config.quote || {
            text: 'Нажмите кнопку "Обновить", чтобы получить новую цитату',
            author: 'Система'
        };
        
        // Загрузка цитат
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
        
        // Создаем контейнер для цитаты
        const quoteContainer = document.createElement('div');
        quoteContainer.className = 'quote-content';
        
        // Элемент для текста цитаты
        const quoteText = document.createElement('div');
        quoteText.className = 'quote-text';
        quoteText.textContent = `"${this.currentQuote.text}"`;
        
        // Элемент для автора цитаты
        const quoteAuthor = document.createElement('div');
        quoteAuthor.className = 'quote-author';
        quoteAuthor.textContent = `— ${this.currentQuote.author}`;
        
        quoteContainer.appendChild(quoteText);
        quoteContainer.appendChild(quoteAuthor);
        
        // Создаем кнопку для обновления цитаты
        const controlsContainer = document.createElement('div');
        controlsContainer.className = 'quote-controls';
        
        const updateButton = document.createElement('button');
        updateButton.className = 'quote-btn';
        updateButton.innerHTML = '<i class="fas fa-sync-alt"></i>Обновить цитату';
        updateButton.addEventListener('click', () => this.fetchNewQuote());
        
        controlsContainer.appendChild(updateButton);
        
        // Добавляем элементы в контент
        this.contentElement.appendChild(quoteContainer);
        this.contentElement.appendChild(controlsContainer);
        
        // Если цитата еще не загружена, загружаем первую
        if (this.currentQuote.text === 'Нажмите кнопку "Обновить", чтобы получить новую цитату') {
            this.fetchNewQuote();
        }
        
        return this.element;
    }

    /**
     * Загружает новую цитату из API
     */
    async fetchNewQuote() {
        // Показываем состояние загрузки
        this.showLoading();
        
        try {
            // Используем Advice Slip API для получения случайного совета (в качестве цитаты)
            const response = await fetch('https://api.adviceslip.com/advice');
            
            if (!response.ok) {
                throw new Error('Не удалось загрузить цитату');
            }
            
            const data = await response.json();
            
            // Обновляем текущую цитату
            this.currentQuote = {
                text: data.slip.advice,
                author: 'Advice Slip API'
            };
            
            // Обновляем отображение
            this.updateContent();
            
        } catch (error) {
            console.error('Ошибка при загрузке цитаты:', error);
            
            // Если API не доступно, используем локальные цитаты
            this.useLocalQuotes();
        }
    }

    /**
     * Использует локальный набор цитат, если API не доступно
     */
    useLocalQuotes() {
        // Локальный набор цитат
        const localQuotes = [
            { text: 'Единственный способ сделать великую работу — любить то, что вы делаете.', author: 'Стив Джобс' },
            { text: 'Имейте смелость следовать своему сердцу и интуиции.', author: 'Стив Джобс' },
            { text: 'Не бойтесь отказываться от хорошего в пользу отличного.', author: 'Джим Коллинз' },
            { text: 'Лучше сделать и пожалеть, чем пожалеть, что не сделал.', author: 'Сергей Королёв' },
            { text: 'Учиться, учиться и еще раз учиться!', author: 'Владимир Ленин' },
            { text: 'Дорогу осилит идущий.', author: 'Древняя мудрость' },
            { text: 'Сложное становится простым, а простое — привычным.', author: 'Константин Циолковский' }
        ];
        
        // Выбираем случайную цитату
        const randomIndex = Math.floor(Math.random() * localQuotes.length);
        this.currentQuote = localQuotes[randomIndex];
        
        // Обновляем отображение
        this.updateContent();
    }

    /**
     * Показывает состояние загрузки
     */
    showLoading() {
        this.isLoading = true;
        
        const quoteContent = this.contentElement.querySelector('.quote-content');
        const controls = this.contentElement.querySelector('.quote-controls');
        
        if (quoteContent) {
            quoteContent.innerHTML = '<div class="quote-loading"><i class="fas fa-spinner fa-spin"></i> Загрузка цитаты...</div>';
        }
        
        if (controls) {
            const button = controls.querySelector('.quote-btn');
            if (button) {
                button.disabled = true;
                button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>Загрузка...';
            }
        }
    }

    /**
     * Обновляет контент виджета
     */
    updateContent() {
        this.isLoading = false;
        
        const quoteContent = this.contentElement.querySelector('.quote-content');
        const controls = this.contentElement.querySelector('.quote-controls');
        
        if (quoteContent) {
            quoteContent.innerHTML = '';
            
            const quoteText = document.createElement('div');
            quoteText.className = 'quote-text';
            quoteText.textContent = `"${this.currentQuote.text}"`;
            
            const quoteAuthor = document.createElement('div');
            quoteAuthor.className = 'quote-author';
            quoteAuthor.textContent = `— ${this.currentQuote.author}`;
            
            quoteContent.appendChild(quoteText);
            quoteContent.appendChild(quoteAuthor);
        }
        
        if (controls) {
            const button = controls.querySelector('.quote-btn');
            if (button) {
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-sync-alt"></i>Обновить цитату';
            }
        }
    }
}