/**
 * products.js - إدارة وعرض المنتجات
 */

// قائمة المنتجات مع الصور المحلية (14 منتج)
const products = [
    { id: 1, name: 'خشب زان روماني', price: 450, image: 'product_1.jpg', description: 'خشب زان عالي الجودة مناسب لصناعة الأثاث الفاخر.' },
    { id: 2, name: 'خشب سويدي درجة أولى', price: 280, image: 'product_2.jpg', description: 'خشب سويدي متين للاستخدامات العامة والبناء.' },
    { id: 3, name: 'ألواح MDF مقاومة للرطوبة', price: 150, image: 'product_3.jpg', description: 'ألواح عالية الكثافة مناسبة للمطابخ والديكورات.' },
    { id: 4, name: 'خشب بلوط (أرو)', price: 600, image: 'product_4.jpg', description: 'خشب بلوط صلب يتميز بصلابته ومظهره الجميل.' },
    { id: 5, name: 'خشب صنوبر', price: 220, image: 'product_5.jpg', description: 'خشب مرن وسهل التشكيل للنجارة الخفيفة.' },
    { id: 6, name: 'ألواح كونترتوب', price: 350, image: 'product_6.jpg', description: 'ألواح مدمجة بتشطيبات ممتازة للطاولات.' },
    { id: 7, name: 'خشب ماهوجني', price: 750, image: 'product_7.jpg', description: 'خشب فاخر بلون أحمر غني للديكورات الكلاسيكية.' },
    { id: 8, name: 'خشب جوز أمريكي', price: 850, image: 'product_8.jpg', description: 'خشب صلب داكن يتميز بالقوة والجمال الفريد.' },
    { id: 9, name: 'ألواح خشب بلاي وود', price: 120, image: 'product_9.jpg', description: 'ألواح متعددة الطبقات شديدة التحمل.' },
    { id: 10, name: 'خشب تيك', price: 950, image: 'product_10.jpg', description: 'مقاوم للماء والرطوبة، مثالي للأثاث الخارجي.' },
    { id: 11, name: 'خشب كرز', price: 680, image: 'product_11.jpg', description: 'يتميز بلونه المائل للاحمرار ولمعانه الطبيعي.' },
    { id: 12, name: 'ألواح قشرة خشب طبيعي', price: 90, image: 'product_12.jpg', description: 'قشرة خشبية لتغليف وتجميل الأسطح.' },
    { id: 13, name: 'خشب عزيزي', price: 400, image: 'product_13.jpg', description: 'مقاوم للعوامل الجوية ويستخدم في بناء القوارب.' },
    { id: 14, name: 'خشب أبيض فلندي', price: 180, image: 'product_14.jpg', description: 'خشب ناعم ومثالي لأعمال الديكور الداخلي.' }
];

// مسار الصور يعتمد على مكان تواجد الصفحة الحالية
const imgBasePath = window.location.pathname.includes('/pages/') ? '../assets/images/' : 'assets/images/';

// عرض المنتجات في الصفحة
function renderProducts(limit = null) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const displayProducts = limit ? products.slice(0, limit) : products;

    displayProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${imgBasePath}${product.image}" alt="${product.name}" class="product-img" onerror="this.src='https://placehold.co/800x600?text=Paris+Wood'">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p style="color: var(--text-light); margin-bottom: 10px; font-size: 0.9rem;">${product.description}</p>
                <div class="product-price">${product.price} ريال</div>
                <button class="btn btn-primary" style="width: 100%;" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// إضافة منتج للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    // حفظ في التخزين المحلي
    localStorage.setItem('pariswood_cart', JSON.stringify(cart));
    
    // تحديث العداد وإظهار الإشعار
    updateCartCount();
    showToast(`تم إضافة ${product.name} إلى السلة بنجاح!`);
}

// تهيئة عرض المنتجات
document.addEventListener('DOMContentLoaded', () => {
    // التحقق مما إذا كنا في الصفحة الرئيسية (لعرض 3 منتجات فقط) أو صفحة المنتجات
    const isHomePage = document.getElementById('home-products');
    if (isHomePage) {
        renderProducts(3); // عرض 3 منتجات في الرئيسية
    } else {
        renderProducts(); // عرض كل المنتجات في صفحة المنتجات
    }
});
