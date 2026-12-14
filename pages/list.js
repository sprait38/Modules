import * as storage from '../modules/local-storage.js';
import { showPreloader, hidePreloader } from '../modules/preloader.js';

const ITEMS_KEY = 'inventoryItems';

// Описание колонок: key — поле записи, type — тип сравнения при сортировке
const COLUMNS = [
    { key: 'name', label: 'Название', type: 'string' },
    { key: 'shelf', label: 'Полка', type: 'string' },
    { key: 'weight', label: 'Вес', type: 'number' },
    { key: 'storageTime', label: 'Время хранения', type: 'date' },
];

let currentSortColumn = null;
let sortDirection = false;

export function renderInventoryPage() {
    showPreloader();

    const inventoryData = storage.loadFromLocalStorage(ITEMS_KEY);

    document.querySelector('#app').innerHTML = `
        <div class="glaf">
            <h1>Склад</h1>
            <a href="#add">Добавить запись</a>
        </div>
        ${createTable(inventoryData)}
    `;

    addEventListeners();

    hidePreloader();
}

function createTable(items) {
    const header = COLUMNS
        .map(column => `<th data-sort="${column.key}">${column.label}</th>`)
        .join('');

    const body = items.length
        ? items.map((item, idx) => `
                <tr>
                    <td>${escapeHtml(item.name)}</td>
                    <td>${escapeHtml(item.shelf)}</td>
                    <td>${escapeHtml(item.weight)}</td>
                    <td>${escapeHtml(item.storageTime)}</td>
                    <td><button class="delete" data-delete="${idx}">Удалить</button></td>
                </tr>`).join('')
        : `<tr><td class="empty" colspan="${COLUMNS.length + 1}">Записей пока нет</td></tr>`;

    return `<table>
                <thead>
                    <tr>
                        ${header}
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${body}
                </tbody>
            </table>`;
}

function addEventListeners() {
    const table = document.querySelector('table');
    if (!table) return;

    table.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => sortTable(th.dataset.sort));
    });

    table.querySelectorAll('button[data-delete]').forEach(button => {
        button.addEventListener('click', () => deleteRecord(Number(button.dataset.delete)));
    });
}

function deleteRecord(idx) {
    storage.removeFromLocalStorageByIndex(ITEMS_KEY, idx);
    renderInventoryPage(); // Перезагружаем страницу
}

function sortTable(columnName) {
    const column = COLUMNS.find(item => item.key === columnName);
    if (!column) return;

    sortDirection = currentSortColumn === columnName ? !sortDirection : false;
    currentSortColumn = columnName;

    const sortedItems = storage.loadFromLocalStorage(ITEMS_KEY)
        .sort((a, b) => compare(column, a, b) * (sortDirection ? 1 : -1));

    storage.saveToLocalStorage(ITEMS_KEY, sortedItems);
    renderInventoryPage();
}

function compare(column, a, b) {
    const valueA = a[column.key] ?? '';
    const valueB = b[column.key] ?? '';

    if (column.type === 'number') {
        return Number(valueA) - Number(valueB);
    }

    if (column.type === 'date') {
        const diff = new Date(valueA) - new Date(valueB);
        if (!Number.isNaN(diff)) return diff;
    }

    return String(valueA).localeCompare(String(valueB), 'ru');
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}