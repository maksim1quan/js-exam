export function set_status(container, message, isError = false) {
    container.textContent = message;
    container.style.color = isError ? 'red' : 'black';
}

export function render_catalog(container, products) {
    container.innerHTML = products.map(
        (item) => `
            <article class="card" data-id="${item.id}">
                ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${item.title}" />` : ''}
                <h2>${item.title}</h2>
                <p>Цена: ${item.price}</p>
                <p>Рейтинг: ${item.rating}</p>
            </article>
        `
    ).join('')
}

export function render_modal(modal, content_el, details) {
    content_el.innerHTML = `
        ${details.thumbnail ? `<img src="${details.thumbnail}" alt="${details.title}" />` : ''}
        <h2>${details.title}</h2>
        <p><strong>Описание:</strong> ${details.description}</p>
        <p><strong>Бренд:</strong> ${details.brand}</p>
        <p><strong>Категория:</strong> ${details.category}</p>
        <p><strong>Остаток:</strong> ${details.stock}</p>
    `;
    if (!modal.open) {
        modal.showModal();
    }
}