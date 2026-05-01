/**
 * cart.js - إدارة سلة المشتريات ونظام الخصومات
 */

let discountPercentage = 0;
let appliedCoupon = '';

// عرض محتويات السلة
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items-list');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        cartSummary.style.display = 'none';
        emptyCartMsg.style.display = 'block';
        return;
    }

    cartItemsContainer.style.display = 'block';
    cartSummary.style.display = 'block';
    emptyCartMsg.style.display = 'none';

    const cartImgBasePath = window.location.pathname.includes('/pages/') ? '../assets/images/' : 'assets/images/';

    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <img src="${cartImgBasePath}${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://placehold.co/800x600?text=Paris+Wood'">
                <div>
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ريال</div>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="btn btn-danger" style="padding: 8px 12px;" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    calculateTotals();
}

// تحديث الكمية
function updateQuantity(index, change) {
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
    } else if (cart[index].quantity + change === 0) {
        removeFromCart(index);
        return;
    }
    
    saveCart();
    renderCart();
    updateCartCount();
}

// إزالة منتج من السلة
function removeFromCart(index) {
    const removedName = cart[index].name;
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
    showToast(`تم إزالة ${removedName} من السلة`, 'success');
}

// حفظ السلة
function saveCart() {
    localStorage.setItem('pariswood_cart', JSON.stringify(cart));
}

// حساب المجاميع
function calculateTotals() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const discountAmount = (subtotal * discountPercentage) / 100;
    const finalTotal = subtotal - discountAmount;

    document.getElementById('subtotal-amount').textContent = `${subtotal.toFixed(2)} ريال`;
    
    const discountRow = document.getElementById('discount-row');
    if (discountPercentage > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('discount-amount').textContent = `-${discountAmount.toFixed(2)} ريال (${discountPercentage}%)`;
    } else {
        discountRow.style.display = 'none';
    }

    document.getElementById('total-amount').textContent = `${finalTotal.toFixed(2)} ريال`;

    // حفظ تفاصيل الطلب استعداداً للدفع
    const orderDetails = {
        items: cart,
        subtotal: subtotal,
        discount: discountAmount,
        total: finalTotal,
        coupon: appliedCoupon
    };
    localStorage.setItem('pariswood_order_details', JSON.stringify(orderDetails));
}

// تطبيق كود الخصم
function applyCoupon() {
    const couponInput = document.getElementById('coupon-code');
    const code = couponInput.value.trim().toUpperCase();

    if (code === '') {
        showToast('الرجاء إدخال كود الخصم', 'error');
        return;
    }

    // أكواد خصم تجريبية
    const validCoupons = {
        'WOOD10': 10,
        'PARIS20': 20,
        'TIMBER5': 5
    };

    if (validCoupons[code]) {
        discountPercentage = validCoupons[code];
        appliedCoupon = code;
        showToast(`تم تطبيق خصم ${discountPercentage}% بنجاح!`, 'success');
        calculateTotals();
    } else {
        discountPercentage = 0;
        appliedCoupon = '';
        showToast('كود الخصم غير صالح', 'error');
        calculateTotals();
    }
}

// المتابعة للدفع
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('سلتك فارغة!', 'error');
        return;
    }
    window.location.href = 'checkout.html';
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
