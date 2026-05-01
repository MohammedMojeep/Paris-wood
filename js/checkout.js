/**
 * checkout.js - معالجة بيانات الدفع وتأكيد الطلب
 */

document.addEventListener('DOMContentLoaded', () => {
    // استرجاع تفاصيل الطلب
    const orderDetails = JSON.parse(localStorage.getItem('pariswood_order_details'));
    
    if (!orderDetails || orderDetails.items.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    // عرض ملخص الطلب
    const orderSummaryContainer = document.getElementById('checkout-order-summary');
    if (orderSummaryContainer) {
        let itemsHtml = orderDetails.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.9rem;">
                <span>${item.name} (x${item.quantity})</span>
                <span>${item.price * item.quantity} ريال</span>
            </div>
        `).join('');

        let summaryHtml = `
            <h3 style="margin-bottom: 20px; color: var(--dark-color); border-bottom: 1px solid #eee; padding-bottom: 10px;">ملخص الطلب</h3>
            ${itemsHtml}
            <div style="border-top: 1px solid #eee; margin-top: 15px; padding-top: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                    <span>المجموع الفرعي:</span>
                    <span>${orderDetails.subtotal.toFixed(2)} ريال</span>
                </div>
        `;

        if (orderDetails.discount > 0) {
            summaryHtml += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; color: var(--success);">
                    <span>الخصم:</span>
                    <span>-${orderDetails.discount.toFixed(2)} ريال</span>
                </div>
            `;
        }

        summaryHtml += `
                <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem; margin-top: 10px; color: var(--primary-color);">
                    <span>الإجمالي النهائي:</span>
                    <span>${orderDetails.total.toFixed(2)} ريال</span>
                </div>
            </div>
        `;

        orderSummaryContainer.innerHTML = summaryHtml;
    }

    // معالجة نموذج الدفع
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // جمع بيانات العميل
            const customerData = {
                name: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                date: new Date().toISOString()
            };

            // دمج تفاصيل الطلب مع بيانات العميل
            const finalOrder = {
                orderId: 'PW' + Math.floor(Math.random() * 1000000),
                customer: customerData,
                order: orderDetails
            };

            // حفظ الطلب النهائي (لتظهر في الفاتورة)
            localStorage.setItem('pariswood_final_order', JSON.stringify(finalOrder));
            
            // إفراغ السلة
            localStorage.removeItem('pariswood_cart');
            localStorage.removeItem('pariswood_order_details');
            
            showToast('تم تأكيد طلبك بنجاح! جاري تحويلك للفاتورة...', 'success');
            
            setTimeout(() => {
                window.location.href = 'invoice.html';
            }, 2000);
        });
    }
});
