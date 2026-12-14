export const saveToLocalStorage = (key, data) => {
    try {
        window.localStorage.setItem(key, JSON.stringify(data));
    } catch (err) {
        console.error('Ошибка при сохранении:', err.message);
    }
};

export const loadFromLocalStorage = key => {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return [];

        const data = JSON.parse(raw);
        return Array.isArray(data) ? data : [];
    } catch (err) {
        console.error('Ошибка при чтении:', err.message);
        return [];
    }
};

// Удаляем элемент по индексу
export const removeFromLocalStorageByIndex = (key, index) => {
    const items = loadFromLocalStorage(key);
    if (index >= 0 && index < items.length) {
        items.splice(index, 1);
        saveToLocalStorage(key, items);
    }
};