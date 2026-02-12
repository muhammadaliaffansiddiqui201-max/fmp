function generateProductHTML(category, name, weight, price, imageUrl) {
    const displayCat = category.charAt(0).toUpperCase() + category.slice(1).replace('mens', "Men's Collection");
    const finalImageUrl = imageUrl || `images/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;
    return `
        <div class="product-card" data-category="${category}" data-name="${name.toLowerCase()}">
            <div class="card-image">
                <div class="image-loader"></div>
                <img src="${finalImageUrl}" alt="${name} - ${displayCat}" loading="lazy" onload="this.previousElementSibling.style.display='none'; this.style.opacity='1';" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <div class="image-fallback" style="display:none;">Image Unavailable</div>
            </div>
            <div class="card-overlay">
                <button class="view-btn buy-now-btn" aria-label="Buy ${name}">Buy Now</button>
            </div>
            <div class="card-info">
                <div class="category">${displayCat}</div>
                <h3>${name}</h3>
                <div class="weight">${weight}</div>
                <div class="price">${price}</div>
            </div>
        </div>`;
}

const products = [
    // (Your product array remains unchanged - 60 items total)
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['gold', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['diamond', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['silver', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['artificial', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['premium', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],
 ['mens collection', 'Royal Gold Ring', 'Weight: 5.2 Grams', 'Rs. 125,000', 'https://aspfashionjewellery.com/cdn/shop/files/IMG-20240217_150149.jpg?v=1708162334&width=1946'],

    // ... (rest of your products array)
];

const gridContainer = document.querySelector('.grid-container');
if (gridContainer) {
    gridContainer.innerHTML = products.map(p => generateProductHTML(...p)).join('');
}