/**
 * invoice.js - عرض الفاتورة وإنشاء ملف PDF
 */

document.addEventListener('DOMContentLoaded', () => {
    // جلب بيانات الطلب النهائي
    const finalOrder = JSON.parse(localStorage.getItem('pariswood_final_order'));
    
    if (!finalOrder) {
        window.location.href = '../index.html';
        return;
    }

    const { orderId, customer, order } = finalOrder;
    
    // تعبئة البيانات في الصفحة
    document.getElementById('invoice-number').textContent = orderId;
    document.getElementById('invoice-date').textContent = new Date(customer.date).toLocaleDateString('ar-SA');
    
    document.getElementById('customer-name').textContent = customer.name;
    document.getElementById('customer-phone').textContent = customer.phone;
    document.getElementById('customer-address').textContent = `${customer.city}، ${customer.address}`;

    // تعبئة جدول المنتجات
    const tbody = document.getElementById('invoice-items');
    order.items.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.price} ريال</td>
            <td>${(item.price * item.quantity).toFixed(2)} ريال</td>
        `;
        tbody.appendChild(tr);
    });

    // تعبئة المجاميع
    document.getElementById('invoice-subtotal').textContent = `${order.subtotal.toFixed(2)} ريال`;
    document.getElementById('invoice-discount').textContent = order.discount > 0 ? `-${order.discount.toFixed(2)} ريال` : '0 ريال';
    document.getElementById('invoice-total').textContent = `${order.total.toFixed(2)} ريال`;

    // زر الطباعة
    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });

    // زر تحميل PDF باستخدام html2pdf.js
    document.getElementById('btn-download-pdf').addEventListener('click', () => {
        const element = document.getElementById('invoice-content');
        
        // خيارات تحويل الـ PDF
        const opt = {
            margin:       10,
            filename:     `فاتورة_${orderId}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // إظهار رسالة تحميل
        showToast('جاري تجهيز الفاتورة للتحميل...', 'success');

        // استخدام html2pdf
        html2pdf().set(opt).from(element).save().then(() => {
            showToast('تم تحميل الفاتورة بنجاح!');
        }).catch(err => {
            console.error('PDF Generation Error:', err);
            showToast('حدث خطأ أثناء إنشاء الملف.', 'error');
        });
    });
});
