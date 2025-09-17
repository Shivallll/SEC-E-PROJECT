// --- Toast ---
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) { clearTimeout(toastTimer); toastEl.textContent = msg; toastEl.classList.add('show'); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000); }

// --- Mini Cart ---
const miniCartEl = document.getElementById('miniCart');
document.querySelector('.cart-link').addEventListener('mouseenter', () => miniCartEl.classList.add('active'));
document.querySelector('.cart-link').addEventListener('mouseleave', () => miniCartEl.classList.remove('active'));
function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); }
function updateCartBadge() { const count = getCart().reduce((s, i) => s + (i.qty || 0), 0); const badge = document.getElementById('cartBadge'); if (count > 0) { badge.style.display = 'inline-block'; badge.textContent = count; } else badge.style.display = 'none'; renderMiniCart(); }
function renderMiniCart() { const cart = getCart(); miniCartEl.innerHTML = ''; if (cart.length === 0) { miniCartEl.innerHTML = '<div style="padding:12px;text-align:center">Cart is empty</div>'; return; } cart.forEach(item => { const div = document.createElement('div'); div.className = 'item'; div.innerHTML = `<img src="${item.img}" alt="${item.name}"><div class="item-info">${item.name} x${item.qty}</div><div class="item-remove">✕</div>`; div.querySelector('.item-remove').addEventListener('click', () => { removeFromCart(item.id); }); miniCartEl.appendChild(div); }); const total = cart.reduce((s, i) => s + i.price * i.qty, 0); const footer = document.createElement('div'); footer.className = 'cart-footer'; footer.innerHTML = `<div>Total: ₹${total}</div><button onclick="location.href='cart.html'">Go to Cart</button>`; miniCartEl.appendChild(footer); }
function removeFromCart(id) { let cart = getCart(); cart = cart.filter(i => i.id !== id); saveCart(cart); updateCartBadge(); showToast('Item removed from cart'); }

// --- Products & Categories ---
const categories = ['Electronics', 'Groceries', 'Beauty', 'Fashion', 'Home & Furniture'];
const products = [];
categories.forEach(cat => { for (let i = 1; i <= 25; i++) { const id = `${cat.replace(/[^a-z0-9]/gi, '')}_${i}`; products.push({ id, name: `${cat} Item ${i}`, price: Math.floor(Math.random() * 4500) + 99, img: `https://picsum.photos/seed/${encodeURIComponent(id)}/400/300`, category: cat }); } });
let activeCategory = null;
const categoryButtonsEl = document.getElementById('categoryButtons');
const categorySectionsEl = document.getElementById('categorySections');
const searchInput = document.getElementById('searchInput');

// --- Banners ---
const bannerEl = document.getElementById('banner');
for (let i = 1; i <= 5; i++) {
    const a = document.createElement('a'); const img = document.createElement('img');
    img.src = `https://picsum.photos/1200/${280 + i * 10}?random=${i}`; a.href = "#"; a.appendChild(img); bannerEl.appendChild(a);
}

// --- Category Buttons ---
function renderCategoryButtons() {
    categoryButtonsEl.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('div'); btn.className = 'category-btn'; btn.textContent = cat;
        btn.addEventListener('click', () => { activeCategory = cat; scrollToCategorySection(cat); });
        categoryButtonsEl.appendChild(btn);
    });
}

// --- Category Sections ---
function renderCategorySections() {
    categorySectionsEl.innerHTML = '';
    categories.forEach(cat => {
        const section = document.createElement('div'); section.className = 'category-section'; section.id = `sec-${cat}`;
        const h2 = document.createElement('h2'); h2.textContent = `Top Deals in ${cat}`; section.appendChild(h2);
        const row = document.createElement('div'); row.className = 'category-products';
        products.filter(p => p.category === cat).slice(0, 10).forEach(p => {
            const card = document.createElement('div'); card.className = 'product-card';
            card.innerHTML = `<img loading="lazy" src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><div class="price">₹${p.price}</div><button>Add to Cart</button>`;
            row.appendChild(card);
            card.querySelector('button').addEventListener('click', () => { addToCart(p.id); });
        });
        section.appendChild(row); categorySectionsEl.appendChild(section);
    });
}

function scrollToCategorySection(cat) {
    const sec = document.getElementById(`sec-${cat}`);
    if (sec) window.scrollTo({ top: sec.offsetTop - 80, behavior: 'smooth' });
}

// --- Add to Cart ---
function addToCart(productId) { const cart = getCart(); const product = products.find(p => p.id === productId); if (!product) return; const found = cart.find(i => i.id === productId); if (found) found.qty += 1; else cart.push({ ...product, qty: 1 }); saveCart(cart); updateCartBadge(); showToast(`${product.name} added to cart`); }

// --- Search ---
document.getElementById('searchBtn').addEventListener('click', () => { const val = searchInput.value.trim(); if (!val) return; activeCategory = null; renderSearch(val); });
function renderSearch(query) {
    categorySectionsEl.innerHTML = ''; const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())); if (filtered.length === 0) { document.getElementById('emptyState').style.display = 'block'; return; } else document.getElementById('emptyState').style.display = 'none';
    const row = document.createElement('div'); row.className = 'category-products';
    filtered.forEach(p => { const card = document.createElement('div'); card.className = 'product-card'; card.innerHTML = `<img loading="lazy" src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><div class="price">₹${p.price}</div><button>Add to Cart</button>`; row.appendChild(card); card.querySelector('button').addEventListener('click', () => { addToCart(p.id); }); });
    categorySectionsEl.appendChild(row);
}

// --- Init ---
function init() { renderCategoryButtons(); renderCategorySections(); updateCartBadge(); }
init();
// Navbar Categories button scroll
document.getElementById('navCategories').addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default link behavior
    const categorySection = document.getElementById('categoryButtons');
    if (categorySection) {
        window.scrollTo({
            top: categorySection.offsetTop - 70, // Adjust for fixed navbar height
            behavior: 'smooth'
        });
    }
});

// Navbar Home button scroll
document.getElementById('navHome').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
