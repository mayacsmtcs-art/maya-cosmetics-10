function displayCart() {
    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    const listContainer = document.getElementById('cartItemsList');
    
    if (!listContainer) return;
    if (cart.length === 0) {
        listContainer.innerHTML = '<p style="text-align:center;padding:20px;">الشنطة فاضية 🌸</p>';
        if(document.getElementById('finalOrderSection')) document.getElementById('finalOrderSection').style.display = 'none';
        return;
    }

    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div style="display:flex; align-items:center; gap:10px; border-bottom:1px solid #eee; padding:10px;">
                <img src="${item.image}" style="width:50px; height:50px; object-fit:cover;">
                <div style="flex:1; font-size:13px;">
                    <b>${item.name}</b><br>
                    <small>${item.variant} x ${item.quantity}</small>
                </div>
                <button onclick="removeItem(${index})" style="color:red; background:none; border:none;">✕</button>
            </div>`;
    });
    listContainer.innerHTML = html;
    calculateFinalTotal();
}

window.removeItem = function(index) {
    let cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('mayaCart', JSON.stringify(cart));
    displayCart();
};

window.calculateFinalTotal = function() {
    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    const govElement = document.getElementById('gov');
    if (!govElement) return;

    const ship = govElement.value ? parseInt(govElement.options[govElement.selectedIndex].getAttribute('data-ship')) : 0;
    const subtotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const total = subtotal + ship;
    const dep = (govElement.value === 'Suez') ? Math.round(total/2) : (ship + 50);

    const summaryBox = document.getElementById('cartSummaryBox');
    if (summaryBox) {
        summaryBox.innerHTML = `
            <div style="font-size:14px; line-height:1.6;">
                <p>المجموع: ${subtotal} ج</p>
                <p>الشحن: ${ship} ج</p>
                <p style="color:#e5989b; font-weight:bold;">الإجمالي: ${total} ج</p>
                <p style="color:red;">العربون المطلوب: ${dep} ج</p>
            </div>`;
    }
    // حفظ القيم لاستخدامها في رسالة الواتساب
    window.lastCalculatedOrder = { subtotal, ship, total, dep };
};

window.sendFullOrder = function(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    const cart = JSON.parse(localStorage.getItem('mayaCart')) || [];
    if (cart.length === 0) return alert("الشنطة فاضية!");

    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const addr = document.getElementById('fullAddress').value;
    const govSelect = document.getElementById('gov');
    const gov = govSelect.options[govSelect.selectedIndex].text;

    if(!name || !phone || !addr) return alert("املي البيانات يا قمر ✨");

    // تجميع تفاصيل المنتجات
    let productsText = "";
    cart.forEach((item, i) => {
        productsText += `${i+1}- ${item.name} (${item.variant}) | عدد: ${item.quantity} | سعر: ${item.price * item.quantity}ج\n`;
    });

    // سحب الحسابات
    const details = window.lastCalculatedOrder || { subtotal: 0, ship: 0, total: 0, dep: 0 };

    // بناء الرسالة النهائية الشاملة
    let text = `🌸 طلب جديد من MAYA 🌸\n\n`;
    text += `👤 الاسم: ${name}\n`;
    text += `📞 الفون: ${phone}\n`;
    text += `📍 المحافظة: ${gov}\n`;
    text += `🏠 العنوان: ${addr}\n`;
    text += `──────────────────\n`;
    text += `🛒 المنتجات:\n${productsText}`;
    text += `──────────────────\n`;
    text += `💰 المجموع: ${details.subtotal} ج\n`;
    text += `🚚 الشحن: ${details.ship} ج\n`;
    text += `✨ الإجمالي: ${details.total} ج\n`;
    text += `⚠️ العربون المطلوب: ${details.dep} ج\n`;
    text += `──────────────────\n`;
    text += `✅ هحول العربون حالا لـ 01020127108`;

    const whatsappUrl = `https://wa.me/201020127108?text=${encodeURIComponent(text)}`;
    
    setTimeout(() => {
        window.location.href = whatsappUrl;
    }, 100);
};

document.addEventListener('DOMContentLoaded', displayCart);