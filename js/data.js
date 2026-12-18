function safeText(value, fallback = 'Не указано') {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }
    return String(value);
}

export function prepare_product_card(product) {
    const id = Number(product?.id);
    const price = Number(product?.price);
    const rating = Number(product?.rating);

    return {
        id: Number.isFinite(id) ? id : 0,
        title: safeText(product?.title, 'Без названия'),
        thumbnail: typeof product?.thumbnail === 'string' && product.thumbnail ? product.thumbnail : '',
        price: Number.isFinite(price) ? `${price} $` : 'Не указано',
        rating: Number.isFinite(rating) ? rating.toFixed(1) : 'Не указано'
    };
}

export function prepare_product_details(product) {
    const stock = Number(product?.stock);

    return {
        title: safeText(product?.title, 'Без названия'),
        description: safeText(product?.description, 'Описание отсутствует'),
        brand: safeText(product?.brand, 'Без бренда'),
        category: safeText(product?.category, 'Без категории'),
        stock: Number.isFinite(stock) ? `${stock} шт.` : 'Не указано',
        thumbnail: typeof product?.thumbnail === 'string' && product.thumbnail ? product.thumbnail : ''
    };
}