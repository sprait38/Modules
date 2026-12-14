window.addEventListener('hashchange', navigate);

export function navigate() {
    switch (window.location.hash) {
        case "#add":
            import('../pages/add.js')
              .then(module => module.renderAddFormPage())
              .catch(err => console.error(err));
            break;
        default:
            import('../pages/list.js')
              .then(module => module.renderInventoryPage())
              .catch(err => console.error(err));
            break;
    }
}