document.addEventListener('DOMContentLoaded', () => {
    const gameCards = document.querySelectorAll('.game-card');

    // 1. Плавное появление карточек при загрузке
    gameCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.cursor = 'pointer';

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // 2. Живой поиск (добавляется автоматически только на странице каталога games.html)
    const pageHeading = document.querySelector('.page-heading');
    if (pageHeading && gameCards.length > 0) {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Поиск игры по названию или жанру...';
        
        // Стили под темную игровую тему (можешь подправить цвета под свой style.css)
        Object.assign(searchInput.style, {
            width: '100%',
            maxWidth: '400px',
            padding: '12px 16px',
            marginTop: '20px',
            borderRadius: '8px',
            border: '1px solid #333',
            backgroundColor: '#1a1a1a',
            color: '#fff',
            fontSize: '16px',
            outline: 'none'
        });

        pageHeading.appendChild(searchInput);

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();

            gameCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const desc = card.querySelector('p').textContent.toLowerCase();

                if (title.includes(query) || desc.includes(query)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 3. Модальное окно при клике на любую карточку игры
    if (gameCards.length > 0) {
        // Создаем разметку модального окна
        const modal = document.createElement('div');
        Object.assign(modal.style, {
            display: 'none',
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: '1000',
            padding: '20px'
        });

        modal.innerHTML = `
            <div class="modal-box" style="background: #18181b; color: #fff; max-width: 500px; width: 100%; border-radius: 12px; overflow: hidden; position: relative; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                <button class="modal-close" style="position: absolute; top: 10px; right: 15px; background: rgba(0,0,0,0.6); border: none; color: #fff; font-size: 24px; cursor: pointer; border-radius: 50%; width: 36px; height: 36px;">&times;</button>
                <img class="modal-img" src="" alt="" style="width: 100%; height: 260px; object-fit: cover;">
                <div style="padding: 20px;">
                    <h2 class="modal-title" style="margin: 0 0 10px 0;"></h2>
                    <p class="modal-desc" style="color: #a1a1aa; line-height: 1.5; margin: 0;"></p>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const modalImg = modal.querySelector('.modal-img');
        const modalTitle = modal.querySelector('.modal-title');
        const modalDesc = modal.querySelector('.modal-desc');
        const closeBtn = modal.querySelector('.modal-close');

        // Открытие окна по клику на карточку
        gameCards.forEach(card => {
            card.addEventListener('click', () => {
                const img = card.querySelector('img');
                const title = card.querySelector('h3').textContent;
                const desc = card.querySelector('p').textContent;

                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalTitle.textContent = title;
                modalDesc.textContent = desc;

                modal.style.display = 'flex';
            });
        });

        // Закрытие по крестику, фону или клавише Esc
        const closeModal = () => { modal.style.display = 'none'; };
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }
});