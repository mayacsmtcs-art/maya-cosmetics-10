// 1. قاعدة بيانات المنتجات الأساسية (كما هي)
const products = [ 
    { type: 'lipgloss', name: 'Maya Lip Gloss', details: '7 Shades | S:190, M:200, D:200', colors: ['#e30b5d', '#D3D3D3', '#7B3F00', '#f08080', '#9B111E', '#964b00', '#ff4477'] },
    { type: 'tint', name: 'Maya Tint', details: 'Ruby shock:130❤️, Coraltini:130🧡', colors: ['#9B111E', '#FF7F50'] }, 
    { type: 'balm', name: 'Maya Lip Balm', details: ' Chocolate:160, Pink:160', colors: [ '#3D1F1F', '#FFC0CB'] },
    { type: 'serum', name: 'Growth Serum', details: 'Coconut oil:135🥥, Jojoba oil:135🤍', colors: ['#F3E5AB', '#FFFFFF'] },
    { type: 'ballet', name: 'Ballet Lip Gloss Set', details: '6 different colours of your choice 🙈', colors: [] },
];

// 2. تحديث عداد الشنطة من الـ LocalStorage
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    // بنجمع كمية كل المنتجات اللي في الشنطة
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if(badge) {
        badge.innerText = totalItems;
    }
}

// تشغيل التحديث فور تحميل الصفحة
updateCartBadge();

// 3. عرض المنتجات (كما هي)
const grid = document.getElementById('productGrid');

function displayProducts() {
    if(!grid) return; // عشان لو شغالين في صفحة تانية مفيهاش جريد
    grid.innerHTML = ''; 
    products.forEach(p => {
        let dots = '';
        p.colors.forEach(c => {
            dots += `<span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${c}; margin-right:3px; border:1px solid #eee;"></span>`;
        });

        grid.innerHTML += `
            <div class="product-card" data-type="${p.type}">
                <div class="image-box">
                    <img src="thumb-${p.type}.jpg" alt="${p.name}" onerror="this.src='${p.type}.jpg'">
                </div>
                <div class="product-info">
                    <div class="color-swatches">${dots}</div>
                    <h3>${p.name}</h3>
                    <a href="product.html?type=${p.type}" class="add-to-cart-btn" style="display: block; text-align: center; text-decoration: none; margin-top:10px;">View Details</a>
                </div>
            </div>
        `;
    });
}

displayProducts();

// 4. وظيفة الفلترة (كما هي)
function filterGallery(category, event) {
    const cards = document.querySelectorAll('.product-card');
    const btns = document.querySelectorAll('.filter-btn');
    
    btns.forEach(b => b.classList.remove('active'));
    if(event) event.currentTarget.classList.add('active');

    cards.forEach(c => {
        c.style.display = (category === 'all' || c.dataset.type === category) ? 'block' : 'none';
    });
}

// 5. وظيفة الأسئلة الشائعة (كما هي)
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        const answer = item.querySelector('.faq-answer');
        const allAnswers = document.querySelectorAll('.faq-answer');
        allAnswers.forEach(ans => {
            if (ans !== answer) ans.style.display = 'none';
        });
        answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
    });
});