const BASE_URL = 'https://dummyjson.com';

export async function fetch_products(limit = 30) {
    const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
    if (!response.ok) {
        throw new Error(`Ошибка загрузки списка: ${response.status}`);
    }
    return response.json();
}

export async function fetch_product_by_id(id) {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
        throw new Error(`Ошибка загрузки товара: ${response.status}`);
    }
    return response.json();
}