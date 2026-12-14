import * as storage from '../modules/local-storage.js';
import { showPreloader, hidePreloader } from '../modules/preloader.js';

const ITEMS_KEY = 'inventoryItems';

export function renderAddFormPage() {
    showPreloader();

    const formHtml = `
    <div class="forma">
        <h1>Добавить запись</h1>
        <form id="add-form" autocomplete="off">
            <label for="name">Название:</label>
            <input type="text" id="name" name="name" required placeholder="Название:" />

            <label for="shelf">Полка:</label>
            <input type="text" id="shelf" name="shelf" required placeholder="Полка:" />

            <label for="weight">Вес:</label>
            <input type="number" id="weight" name="weight" step="any" min="0" required placeholder="Вес:" />

            <label for="storageTime">Время хранения:</label>
            <input type="date" id="storageTime" name="storageTime" required />

            <button type="submit">Добавить запись</button>
        </form>
    </div>
    `;

    document.querySelector('#app').innerHTML = formHtml;

    document.querySelector('#add-form').addEventListener('submit', handleSubmit);

    hidePreloader();
}

function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    // Проверка валидности полей формы
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const item = {
        name: String(data.get('name') ?? '').trim(),
        shelf: String(data.get('shelf') ?? '').trim(),
        weight: Number(data.get('weight')),
        storageTime: String(data.get('storageTime') ?? '').trim(),
    };

    if (!item.name || !item.shelf || !item.storageTime || !Number.isFinite(item.weight)) {
        alert('Вы пропустили это поля!');
        return;
    }

    const items = storage.loadFromLocalStorage(ITEMS_KEY);
    items.push(item);
    storage.saveToLocalStorage(ITEMS_KEY, items);

    location.hash = '#'; // Переход обратно на главную страницу
}