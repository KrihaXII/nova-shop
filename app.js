// БАЗА ДАННЫХ
const products = [
    { id: 1, title: "Кроссовки Urban Flex", price: 7990, category: "обувь", sub: "летняя-мужская", sizes: ["40","41","42","43","44"], img1: "images/shoe_01_1.jpg", img2: "images/shoe_01_2.jpg", badge: "new", desc: "Легкие и стильные кроссовки для города. Отличная амортизация и дышащий верх." },
    { id: 2, title: "Кеды Street Style", price: 5990, category: "обувь", sub: "летняя-мужская", sizes: ["40","41","42","43"], img1: "images/shoe_02_1.jpg", img2: "images/shoe_02_2.jpg", badge: "", desc: "Классические кеды на каждый день. Подходят под любой образ." },
    { id: 3, title: "Ботинки Winter Pro", price: 12990, category: "обувь", sub: "зимняя-мужская", sizes: ["41","42","43","44","45"], img1: "images/shoe_03_1.jpg", img2: "images/shoe_03_2.jpg", badge: "", desc: "Теплые и непромокаемые ботинки для суровых зим." },
    { id: 4, title: "Тимберленды Classic", price: 15990, category: "обувь", sub: "зимняя-мужская", sizes: ["42","43","44"], img1: "images/shoe_04_1.jpg", img2: "images/shoe_04_2.jpg", badge: "sale", desc: "Легендарные ботинки, которые никогда не выходят из моды." },
    { id: 5, title: "Кроссовки Light Run", price: 6990, category: "обувь", sub: "летняя-женская", sizes: ["36","37","38","39","40"], img1: "images/shoe_05_1.jpg", img2: "images/shoe_05_2.jpg", badge: "", desc: "Идеальны для бега и активного отдыха. Легкие как перышко." },
    { id: 6, title: "Сандалии Summer Vibe", price: 3990, category: "обувь", sub: "летняя-женская", sizes: ["36","37","38"], img1: "images/shoe_06_1.jpg", img2: "images/shoe_06_2.jpg", badge: "new", desc: "Удобные сандалии для жаркого лета." },
    { id: 7, title: "Сапоги Snow Queen", price: 11990, category: "обувь", sub: "зимняя-женская", sizes: ["36","37","38","39"], img1: "images/shoe_07_1.jpg", img2: "images/shoe_07_2.jpg", badge: "", desc: "Стильные и теплые сапоги с натуральным мехом." },
    { id: 8, title: "Ботинки Chunky", price: 9990, category: "обувь", sub: "зимняя-женская", sizes: ["37","38","39","40"], img1: "images/shoe_08_1.jpg", img2: "images/shoe_08_2.jpg", badge: "", desc: "Массивные ботинки в трендовом стиле." },
    { id: 9, title: "Худи Oversize Black", price: 4990, category: "верхняя одежда", sub: "худи", sizes: ["S","M","L","XL","XXL"], img1: "images/hoodie_01_1.jpg", img2: "images/hoodie_01_2.jpg", badge: "new", desc: "Базовое черное худи оверсайз. Плотный футер, не теряет форму." },
    { id: 10, title: "Худи Graphic Print", price: 5490, category: "верхняя одежда", sub: "худи", sizes: ["M","L","XL"], img1: "images/hoodie_02_1.jpg", img2: "images/hoodie_02_2.jpg", badge: "", desc: "Худи с ярким принтом. Выделяйся из толпы." },
    { id: 11, title: "Зипка Tech Wear", price: 6990, category: "верхняя одежда", sub: "зипки", sizes: ["S","M","L","XL"], img1: "images/zip_01_1.jpg", img2: "images/zip_01_2.jpg", badge: "", desc: "Технологичная зипка с водоотталкивающей пропиткой." },
    { id: 12, title: "Зипка Fleece Grey", price: 5990, category: "верхняя одежда", sub: "зипки", sizes: ["M","L","XL","XXL"], img1: "images/zip_02_1.jpg", img2: "images/zip_02_2.jpg", badge: "sale", desc: "Теплая флисовая зипка для прохладных вечеров." },
    { id: 13, title: "Худи Cropped Pink", price: 4590, category: "верхняя одежда", sub: "худи", sizes: ["XS","S","M"], img1: "images/hoodie_03_1.jpg", img2: "images/hoodie_03_2.jpg", badge: "", desc: "Укороченное худи нежного розового цвета." },
    { id: 14, title: "Худи Soft Cotton", price: 4990, category: "верхняя одежда", sub: "худи", sizes: ["S","M","L"], img1: "images/hoodie_04_1.jpg", img2: "images/hoodie_04_2.jpg", badge: "", desc: "Мягкое худи из 100% хлопка. Максимальный комфорт." },
    { id: 15, title: "Зипка Sporty", price: 5490, category: "верхняя одежда", sub: "зипки", sizes: ["S","M","L","XL"], img1: "images/zip_03_1.jpg", img2: "images/zip_03_2.jpg", badge: "new", desc: "Спортивная зипка для тренировок и прогулок." },
    { id: 16, title: "Зипка Vintage Wash", price: 6490, category: "верхняя одежда", sub: "зипки", sizes: ["M","L","XL"], img1: "images/zip_04_1.jpg", img2: "images/zip_04_2.jpg", badge: "", desc: "Зипка с эффектом винтажной стирки." },
    { id: 17, title: "Футболка Basic White", price: 1990, category: "верхняя одежда", sub: "футболки", sizes: ["S","M","L","XL","XXL"], img1: "images/tshirt_01_1.jpg", img2: "images/tshirt_01_2.jpg", badge: "", desc: "Базовая белая футболка. Маст-хэв в гардеробе." },
    { id: 18, title: "Футболка Acid Black", price: 2490, category: "верхняя одежда", sub: "футболки", sizes: ["M","L","XL"], img1: "images/tshirt_02_1.jpg", img2: "images/tshirt_02_2.jpg", badge: "new", desc: "Черная футболка с эффектом кислотного принта." },
    { id: 19, title: "Поло Smart Casual", price: 3490, category: "верхняя одежда", sub: "поло", sizes: ["M","L","XL","XXL"], img1: "images/polo_01_1.jpg", img2: "images/polo_01_2.jpg", badge: "", desc: "Стильное поло для офиса или встречи с друзьями." },
    { id: 20, title: "Поло Retro Stripes", price: 3990, category: "верхняя одежда", sub: "поло", sizes: ["S","M","L"], img1: "images/polo_02_1.jpg", img2: "images/polo_02_2.jpg", badge: "", desc: "Поло в ретро-стиле с полосками." },
    { id: 21, title: "Лонгслив Thermal", price: 2990, category: "верхняя одежда", sub: "лонгсливы", sizes: ["S","M","L","XL"], img1: "images/longsleeve_01_1.jpg", img2: "images/longsleeve_01_2.jpg", badge: "", desc: "Термолонгслив для холодной погоды." },
    { id: 22, title: "Лонгслив Minimal", price: 2790, category: "верхняя одежда", sub: "лонгсливы", sizes: ["M","L","XL"], img1: "images/longsleeve_02_1.jpg", img2: "images/longsleeve_02_2.jpg", badge: "sale", desc: "Минималистичный лонгслив без лишних деталей." },
    { id: 23, title: "Футболка Oversize Fit", price: 2290, category: "верхняя одежда", sub: "футболки", sizes: ["S","M","L"], img1: "images/tshirt_03_1.jpg", img2: "images/tshirt_03_2.jpg", badge: "", desc: "Свободная футболка оверсайз." },
    { id: 24, title: "Футболка Crop Top", price: 1890, category: "верхняя одежда", sub: "футболки", sizes: ["XS","S","M"], img1: "images/tshirt_04_1.jpg", img2: "images/tshirt_04_2.jpg", badge: "", desc: "Укороченная футболка для смелых образов." },
    { id: 25, title: "Поло Женское Slim", price: 3290, category: "верхняя одежда", sub: "поло", sizes: ["XS","S","M","L"], img1: "images/polo_03_1.jpg", img2: "images/polo_03_2.jpg", badge: "new", desc: "Приталенное женское поло." },
    { id: 26, title: "Лонгслив Striped", price: 2890, category: "верхняя одежда", sub: "лонгсливы", sizes: ["S","M","L"], img1: "images/longsleeve_03_1.jpg", img2: "images/longsleeve_03_2.jpg", badge: "", desc: "Лонгслив в полоску." },
    { id: 27, title: "Штаны Cargo Street", price: 5490, category: "аксессуары", sub: "штаны", sizes: ["S","M","L","XL"], img1: "images/pants_01_1.jpg", img2: "images/pants_01_2.jpg", badge: "", desc: "Карго штаны с множеством карманов." },
    { id: 28, title: "Джоггеры Sport", price: 3990, category: "аксессуары", sub: "штаны", sizes: ["M","L","XL"], img1: "images/pants_02_1.jpg", img2: "images/pants_02_2.jpg", badge: "", desc: "Удобные джоггеры для спорта." },
    { id: 29, title: "Кепка NØVA Classic", price: 1990, category: "аксессуары", sub: "кепки", sizes: ["One Size"], img1: "images/acc_01_1.jpg", img2: "images/acc_01_2.jpg", badge: "new", desc: "Фирменная кепка с логотипом." },
    { id: 30, title: "Сумка Crossbody", price: 3490, category: "аксессуары", sub: "сумки", sizes: ["One Size"], img1: "images/acc_02_1.jpg", img2: "images/acc_02_2.jpg", badge: "", desc: "Удобная сумка через плечо." }
];

// СОСТОЯНИЕ
let currentUser = JSON.parse(localStorage.getItem('novaUser')) || null;
let cart = [];
let wishlist = [];
let currentCategory = 'all';
let currentSearch = '';
let currentProductForSize = null;
let selectedSizeForModal = null;
let selectedPdpSize = null;

// ИНИЦИАЛИЗАЦИЯ
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadUserData();
    renderCategories();
    renderProducts();
    setupEventListeners();
});

// УПРАВЛЕНИЕ ДАННЫМИ ПОЛЬЗОВАТЕЛЯ
function loadUserData() {
    if (currentUser) {
        document.getElementById('profileLoggedOut').classList.add('hidden');
        document.getElementById('profileLoggedIn').classList.remove('hidden');
        document.getElementById('userEmailDisplay').textContent = currentUser.email;
        
        const headerUserName = document.getElementById('headerUserName');
        headerUserName.style.display = 'inline';
        headerUserName.textContent = currentUser.email.split('@')[0];

        cart = currentUser.cart || [];
        wishlist = currentUser.wishlist || [];
    } else {
        document.getElementById('profileLoggedOut').classList.remove('hidden');
        document.getElementById('profileLoggedIn').classList.add('hidden');
        document.getElementById('headerUserName').style.display = 'none';
        cart = [];
        wishlist = [];
    }
    updateCartUI();
    updateWishlistUI();
    renderProducts();
}

function saveUserData() {
    if (currentUser) {
        currentUser.cart = cart;
        currentUser.wishlist = wishlist;
        localStorage.setItem('novaUser', JSON.stringify(currentUser));
    }
}

function loginUser(email) {
    currentUser = { email: email, cart: [], wishlist: [] };
    localStorage.setItem('novaUser', JSON.stringify(currentUser));
    loadUserData();
    document.getElementById('profileModal').classList.remove('active');
    showToast(`Добро пожаловать, ${email.split('@')[0]}!`);
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('novaUser');
    loadUserData();
    document.getElementById('profileModal').classList.remove('active');
    showToast('Вы вышли из аккаунта');
}

// ТЕМА
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
}
function updateThemeIcon(theme) {
    document.getElementById('themeToggle').innerHTML = theme === 'dark' 
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
}

// КАТЕГОРИИ
function renderCategories() {
    const tree = document.getElementById('categoryTree');
    const structure = {
        'обувь': { name: 'Обувь', subs: { 'летняя-мужская': 'Летняя (М)', 'летняя-женская': 'Летняя (Ж)', 'зимняя-мужская': 'Зимняя (М)', 'зимняя-женская': 'Зимняя (Ж)' } },
        'верхняя одежда': { name: 'Верхняя одежда', subs: { 'худи': 'Худи', 'зипки': 'Зипки', 'футболки': 'Футболки', 'поло': 'Поло', 'лонгсливы': 'Лонгсливы' } },
        'аксессуары': { name: 'Аксессуары / Штаны', subs: { 'штаны': 'Штаны', 'кепки': 'Кепки', 'сумки': 'Сумки' } }
    };
    let html = '';
    for (const [key, data] of Object.entries(structure)) {
        html += `
            <div class="cat-item">
                <div class="cat-title" onclick="toggleCategory(this, '${key}')">${data.name} <span>▾</span></div>
                <div class="cat-subs">
                    <div class="sub-cat" onclick="filterBySub('${key}', 'all', this)">Все ${data.name.split(' ')[0]}</div>
                    ${Object.entries(data.subs).map(([subKey, subName]) => 
                        `<div class="sub-cat" onclick="filterBySub('${key}', '${subKey}', this)">${subName}</div>`
                    ).join('')}
                </div>
            </div>
        `;
    }
    tree.innerHTML = html;
}
function toggleCategory(el, key) { el.nextElementSibling.classList.toggle('open'); }
function filterBySub(category, sub, el) {
    currentCategory = sub === 'all' ? category : sub;
    document.querySelectorAll('.sub-cat, .cat-title').forEach(e => e.classList.remove('active'));
    if(el) el.classList.add('active');
    goToCatalog();
    renderProducts();
}

// РЕНДЕР ТОВАРОВ
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('emptyState');
    const title = document.getElementById('catalogTitle');
    const sort = document.getElementById('sortSelect').value;
    
    let filtered = products.filter(p => {
        const matchCategory = currentCategory === 'all' || p.category === currentCategory || p.sub === currentCategory;
        const matchSearch = p.title.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);

    title.textContent = currentSearch ? `Результаты: "${currentSearch}"` : (currentCategory === 'all' ? 'Все товары' : 'Категория');

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        grid.innerHTML = filtered.map(p => {
            const isFav = wishlist.some(item => item.id === p.id);
            return `
            <div class="product-card fade-in-up">
                ${p.badge ? `<div class="badge ${p.badge}">${p.badge}</div>` : ''}
                <div class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleWishlist(event, ${p.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
                <div class="img-container" onclick="openProductPage(${p.id})">
                    <img src="${p.img1}" alt="${p.title}" class="primary" onerror="this.src='https://via.placeholder.com/300x400?text=Нет+фото'">
                    <img src="${p.img2}" alt="${p.title}" class="secondary" onerror="this.src='https://via.placeholder.com/300x400?text=Нет+фото'">
                </div>
                <div class="product-info">
                    <div class="product-title" onclick="openProductPage(${p.id})">${p.title}</div>
                    <div class="product-price">${p.price.toLocaleString()} ₽</div>
                    <button class="add-to-cart-card" onclick="openSizeModal(event, ${p.id})">В корзину</button>
                </div>
            </div>
        `}).join('');
    }
}

// МОДАЛКА РАЗМЕРА
function openSizeModal(event, productId) {
    event.stopPropagation();
    currentProductForSize = products.find(p => p.id === productId);
    selectedSizeForModal = null;
    document.getElementById('modalSizesContainer').innerHTML = currentProductForSize.sizes.map(size => 
        `<button class="size-option-btn" onclick="selectSizeForModal('${size}', this)">${size}</button>`
    ).join('');
    document.getElementById('sizeModal').classList.add('active');
}
function selectSizeForModal(size, btn) {
    selectedSizeForModal = size;
    document.querySelectorAll('.size-option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}
function confirmAddToCart() {
    if (!selectedSizeForModal) return showToast('Пожалуйста, выберите размер!');
    addToCart(currentProductForSize.id, selectedSizeForModal);
    document.getElementById('sizeModal').classList.remove('active');
}

// СТРАНИЦА ТОВАРА
function openProductPage(productId) {
    const product = products.find(p => p.id === productId);
    const isFav = wishlist.some(item => item.id === productId);
    
    const page = document.getElementById('productPageView');
    page.innerHTML = `
        <div style="width: 100%;">
            <button class="pdp-back-btn" onclick="goToCatalog()">← Назад в каталог</button>
            <div class="product-page">
                <div class="pdp-gallery">
                    <div class="pdp-main-img">
                        <img src="${product.img1}" alt="${product.title}" id="mainPdpImg" onerror="this.src='https://via.placeholder.com/500x600?text=Нет+фото'">
                    </div>
                    <div class="pdp-thumbs">
                        <img src="${product.img1}" class="active" onclick="changePdpImage(this, '${product.img1}')" onerror="this.src='https://via.placeholder.com/80x100'">
                        <img src="${product.img2}" onclick="changePdpImage(this, '${product.img2}')" onerror="this.src='https://via.placeholder.com/80x100'">
                    </div>
                </div>
                <div class="pdp-info">
                    <h1 class="pdp-title">${product.title}</h1>
                    <div class="pdp-price">${product.price.toLocaleString()} ₽</div>
                    <p class="pdp-desc">${product.desc}</p>
                    
                    <span class="pdp-size-label">Выберите размер:</span>
                    <div class="pdp-sizes" id="pdpSizesContainer">
                        ${product.sizes.map(s => `<button class="pdp-size-btn" onclick="selectPdpSize('${s}', this)">${s}</button>`).join('')}
                    </div>
                    
                    <div class="pdp-actions">
                        <button class="pdp-btn-buy" onclick="addToCartFromPdp(${product.id})">Добавить в корзину</button>
                        <button class="fav-btn ${isFav ? 'active' : ''}" style="position:static; width:60px; height:60px; border-radius:16px;" onclick="toggleWishlist(event, ${product.id})">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('catalogWrapper').classList.add('hidden');
    page.classList.remove('hidden');
    window.scrollTo(0,0);
}
function changePdpImage(el, src) {
    document.getElementById('mainPdpImg').src = src;
    document.querySelectorAll('.pdp-thumbs img').forEach(img => img.classList.remove('active'));
    el.classList.add('active');
}
function selectPdpSize(size, btn) {
    selectedPdpSize = size;
    document.querySelectorAll('.pdp-size-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}
function addToCartFromPdp(id) {
    if (!selectedPdpSize) return showToast('Выберите размер!');
    addToCart(id, selectedPdpSize);
    selectedPdpSize = null;
    document.querySelectorAll('.pdp-size-btn').forEach(b => b.classList.remove('selected'));
}
function goToCatalog() {
    document.getElementById('productPageView').classList.add('hidden');
    document.getElementById('catalogWrapper').classList.remove('hidden');
    renderProducts();
}

// КОРЗИНА
function addToCart(productId, size) {
    if (!currentUser) {
        showToast('Пожалуйста, войдите в аккаунт!');
        toggleProfile(true);
        return;
    }
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) existingItem.qty += 1;
    else cart.push({ ...product, size, qty: 1 });
    saveUserData();
    updateCartUI();
    showToast(`Товар "${product.title}" добавлен!`);
}
function updateCartUI() {
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    const itemsContainer = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p style="text-align:center; color:var(--text-secondary); margin-top:50px;">Корзина пуста</p>';
        totalEl.textContent = '0 ₽';
    } else {
        itemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img1}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/90x110'">
                <div class="cart-item-info">
                    <div class="cart-item-title" title="${item.title}">${item.title}</div>
                    <div class="cart-item-size">Размер: ${item.size}</div>
                    <div class="cart-item-price">${(item.price * item.qty).toLocaleString()} ₽</div>
                    <div class="cart-item-controls">
                        <button onclick="changeQty(${item.id}, '${item.size}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${item.id}, '${item.size}', 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')">Удалить</button>
                    </div>
                </div>
            </div>
        `).join('');
        totalEl.textContent = cart.reduce((sum, item) => sum + (item.price * item.qty), 0).toLocaleString() + ' ₽';
    }
}
function changeQty(id, size, delta) {
    const item = cart.find(i => i.id === id && i.size === size);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) removeFromCart(id, size);
        else { saveUserData(); updateCartUI(); }
    }
}
function removeFromCart(id, size) { cart = cart.filter(i => !(i.id === id && i.size === size)); saveUserData(); updateCartUI(); }
function clearCart() { cart = []; saveUserData(); updateCartUI(); }
function toggleCart(open) {
    document.getElementById('cartPanel').classList.toggle('open', open);
    document.getElementById('cartOverlay').classList.toggle('active', open);
    if (window.innerWidth > 1024) document.querySelector('.layout').classList.toggle('cart-open', open);
}

// WISHLIST
function toggleWishlist(event, productId) {
    event.stopPropagation();
    if (!currentUser) {
        showToast('Пожалуйста, войдите в аккаунт!');
        toggleProfile(true);
        return;
    }
    const index = wishlist.findIndex(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (index === -1) {
        wishlist.push(product);
        showToast('Добавлено в Wishlist!');
    } else {
        wishlist.splice(index, 1);
        showToast('Удалено из Wishlist');
    }
    saveUserData();
    updateWishlistUI();
    renderProducts(); 
    
    const pdpFavBtn = document.querySelector('.product-page .fav-btn');
    if (pdpFavBtn && !document.getElementById('productPageView').classList.contains('hidden')) {
        const isFav = wishlist.some(item => item.id === productId);
        pdpFavBtn.classList.toggle('active', isFav);
        pdpFavBtn.querySelector('svg').setAttribute('fill', isFav ? 'currentColor' : 'none');
    }
}
function updateWishlistUI() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
    const listHtml = wishlist.map(item => `
        <div class="wishlist-item">
            <img src="${item.img1}" onerror="this.src='https://via.placeholder.com/70x90'">
            <div class="wishlist-info">
                <div class="wishlist-title">${item.title}</div>
                <div class="wishlist-price">${item.price.toLocaleString()} ₽</div>
            </div>
            <button class="remove-wishlist" onclick="toggleWishlist(event, ${item.id})">Удалить</button>
        </div>
    `).join('');
    document.getElementById('wishlistList').innerHTML = listHtml || '<p style="text-align:center; color:var(--text-secondary);">Wishlist пуст</p>';
    document.getElementById('profileFavsList').innerHTML = listHtml || '<p style="text-align:center; color:var(--text-secondary);">Wishlist пуст</p>';
}

// UI
function showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:var(--accent); color:var(--accent-text); padding:14px 28px; border-radius:30px; z-index:999; font-weight:600; box-shadow:0 10px 30px rgba(0,0,0,0.2); animation: fadeIn 0.3s;';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}
function resetFilters() {
    currentCategory = 'all'; currentSearch = '';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.sub-cat, .cat-title').forEach(e => e.classList.remove('active'));
    renderProducts();
}
function focusSearch() { document.getElementById('searchInput').focus(); window.scrollTo(0, 0); }
function toggleProfile(open) { document.getElementById('profileModal').classList.toggle('active', open); }
function switchProfileTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
    event.target.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
}

// ИВЕНТЫ
function setupEventListeners() {
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('cartBtnHeader').addEventListener('click', () => toggleCart(true));
    document.getElementById('closeCart').addEventListener('click', () => toggleCart(false));
    document.getElementById('cartOverlay').addEventListener('click', () => toggleCart(false));
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    document.getElementById('wishlistBtnHeader').addEventListener('click', () => document.getElementById('wishlistModal').classList.add('active'));
    document.getElementById('closeWishlist').addEventListener('click', () => document.getElementById('wishlistModal').classList.remove('active'));
    document.getElementById('profileBtnHeader').addEventListener('click', () => toggleProfile(true));
    document.getElementById('closeProfile').addEventListener('click', () => toggleProfile(false));
    document.getElementById('searchBtn').addEventListener('click', () => { currentSearch = document.getElementById('searchInput').value.trim(); goToCatalog(); renderProducts(); });
    document.getElementById('searchInput').addEventListener('keypress', (e) => { if (e.key === 'Enter') { currentSearch = e.target.value.trim(); goToCatalog(); renderProducts(); } });
    document.getElementById('sortSelect').addEventListener('change', renderProducts);
    document.getElementById('closeSizeModal').addEventListener('click', () => document.getElementById('sizeModal').classList.remove('active'));
    document.getElementById('confirmSizeBtn').addEventListener('click', confirmAddToCart);

    const checkoutModal = document.getElementById('checkoutModal');
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (!currentUser) return showToast('Войдите в аккаунт для оформления!');
        if (cart.length === 0) return showToast('Корзина пуста!');
        checkoutModal.classList.add('active');
    });
    document.getElementById('closeCheckout').addEventListener('click', () => checkoutModal.classList.remove('active'));
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        checkoutModal.classList.remove('active');
        clearCart();
        showToast('Заказ успешно оформлен!');
        toggleCart(false);
    });

    document.getElementById('loginBtn').addEventListener('click', () => {
        const email = document.getElementById('loginEmail').value;
        if (!email || !document.getElementById('loginPass').value) return showToast('Заполните Email и Пароль');
        if (document.getElementById('use2FA').checked) {
            document.getElementById('twoFAModal').classList.add('active');
        } else {
            loginUser(email);
        }
    });

    document.getElementById('verify2FA').addEventListener('click', () => {
        if (document.getElementById('twoFACode').value === '1234') {
            document.getElementById('twoFAModal').classList.remove('active');
            loginUser(document.getElementById('loginEmail').value);
        } else {
            showToast('Неверный код! Попробуйте 1234');
        }
    });

    document.getElementById('logoutBtn').addEventListener('click', logoutUser);
}
// --- НОВОГОДНИЙ СНЕГОПАД ---
function createSnow() {
    const container = document.getElementById('snow-container');
    if (!container) return;
    
    const snowflakeCount = 50; // Количество снежинок (можно увеличить)
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❅'; // Символ снежинки
        
        // Рандомные параметры для каждой снежинки
        const left = Math.random() * 100; // Позиция по горизонтали
        const animationDuration = Math.random() * 5 + 5; // Скорость падения (5-10 сек)
        const delay = Math.random() * 5; // Задержка старта
        const size = Math.random() * 1.5 + 0.5; // Размер
        
        snowflake.style.left = left + '%';
        snowflake.style.animationDuration = animationDuration + 's';
        snowflake.style.animationDelay = delay + 's';
        snowflake.style.fontSize = size + 'em';
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;
        
        container.appendChild(snowflake);
    }
}

// Запускаем снег после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    createSnow();
});