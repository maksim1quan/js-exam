import { fetch_products, fetch_product_by_id } from "./api.js";
import { prepare_product_card, prepare_product_details } from "./data.js";
import { set_status, render_catalog, render_modal } from "./ui.js";

const status_el = document.querySelector('#status');
const catalog_el = document.querySelector('#catalog');
const modal_el = document.querySelector('#modal_window');
const modal_content_el = document.querySelector('#modal_content');
const modal_button_el = document.querySelector('#modal_button');

async function init() {
    set_status(status_el, 'Загрузка списка товаров');
    try {
        const data = await fetch_products(30);
        const items = Array.isArray(data?.products) ? data.products.map(prepare_product_card) : [];
        render_catalog(catalog_el, items);
        set_status(status_el, '');
    } catch (error) {
        set_status(status_el, `Ошибка: ${error.message}`, true);
    }
}

catalog_el.addEventListener('click', async (event) => {
    const card = event.target.closest('.card');
    if (!card) return;

    const id = card.dataset.id;
    if (!id) return;

    set_status(status_el, 'Загрузка карточки товара');
    try {
        const product = await fetch_product_by_id(id);
        const details = prepare_product_details(product);
        render_modal(modal_el, modal_content_el, details);
        set_status(status_el, '');
    } catch (error) {
        set_status(status_el, `Ошибка: ${error.message}`, true);
    }

});

modal_button_el.addEventListener('click', () => {
    modal_el.close();
});

init();