// Ma'lumotlar bazasi (Simulyatsiya)
let products = [
    { id: 1, name: 'Klassik Kostyum', category: 'kostyum', price: 1200000, image: 'https://images.unsplash.com/photo-1594932224827-c0020479b12e?w=500', isNew: true },
    { id: 2, name: 'Slim Fit Shim', category: 'shim', price: 350000, image: 'https://images.unsplash.com/photo-1624371414361-e6e8ea06255d?w=500', isNew: false },
];

let cart = [];

// Tovarlarni chiqarish
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if(!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card bg-white rounded-2xl overflow-hidden p-4">
            <img src="${product.image}" class="w-full h-48 object-cover rounded-xl mb-4">
            <h4 class="font-bold text-gray-800">${product.name}</h4>
            <p class="text-purple-600 font-bold mt-2">${product.price.toLocaleString()} so'm</p>
            <button onclick="addToCart(${product.id})" class="w-full mt-4 bg-gray-100 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition">
                Savatga qo'shish
            </button>
        </div>
    `).join('');
}

// Savatga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateUI();
}

function updateUI() {
    document.getElementById('cartCount').innerText = cart.length;
    renderCartList();
}

function renderCartList() {
    const list = document.getElementById('cartList');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    
    list.innerHTML = cart.map(item => `
        <div class="flex justify-between items-center border-b pb-2">
            <span>${item.name}</span>
            <span class="font-bold">${item.price.toLocaleString()}</span>
        </div>
    `).join('');
    
    document.getElementById('cartTotal').innerText = total.toLocaleString();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.querySelector('.overlay').classList.toggle('active');
}

function closeAllPanels() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.querySelector('.overlay').classList.remove('active');
}

// Sahifa yuklanganda
document.addEventListener('DOMContentLoaded', renderProducts);