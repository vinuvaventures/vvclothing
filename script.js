const inventory = [
    { id: 1, name: "Vinu Royal Gold Silk Saree", category: "Saree", price: 4500, img: "https://images.unsplash.com/photo-1610030469915-9a88e4703a13?w=500" },
    { id: 2, name: "Emerald Boutique Kurti", category: "Kurti", price: 1800, img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500" },
    { id: 3, name: "Luxury Bridal Lehenga", category: "Lehenga", price: 12000, img: "https://images.unsplash.com/photo-1595967783875-c371f35d8049?w=500" },
    { id: 4, name: "Classic Forest Green Saree", category: "Saree", price: 2200, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500" }
];

let cart = [];

function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <div class="product-info">
                <h4 style="margin:0 0 10px 0;">${p.name}</h4>
                <p style="color:var(--gold); font-weight:bold; margin-bottom:15px;">₹${p.price}</p>
                <button class="buy-btn" onclick="addToCart(${p.id})">Add to Bag</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = inventory.find(p => p.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    updateCartUI();
    document.getElementById('cartDrawer').classList.add('open');
}

function updateCartUI() {
    const itemsDiv = document.getElementById('cartItems');
    itemsDiv.innerHTML = cart.map(item => `
        <div style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #222;">
            <span style="font-size:14px;">${item.name}</span>
            <span style="color:var(--gold)">₹${item.price}</span>
        </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('totalPrice').innerText = total;
}

function toggleCart() { document.getElementById('cartDrawer').classList.toggle('open'); }

function sendOrder() {
    const name = document.getElementById('custName').value;
    const address = document.getElementById('custAddress').value;
    if(!name || !address) return alert("Please enter your name and address to proceed!");

    let orderText = `*New Order from Vinu Boutique Website*%0A%0A`;
    orderText += `*Customer:* ${name}%0A*Address:* ${address}%0A%0A*Items:*%0A`;
    cart.forEach(item => orderText += `- ${item.name} (₹${item.price})%0A`);
    orderText += `%0A*Total Amount:* ₹${document.getElementById('totalPrice').innerText}`;

    // Replace with your actual WhatsApp number
    const myNumber = "919876543210"; 
    window.open(`https://wa.me/${myNumber}?text=${orderText}`, '_blank');
}

function filterCategory(cat) {
    if(cat === 'all') renderProducts(inventory);
    else renderProducts(inventory.filter(p => p.category === cat));
}

// Initial Load
renderProducts(inventory);