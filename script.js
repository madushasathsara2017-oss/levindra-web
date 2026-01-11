// උදාහරණයක් ලෙස බඩු ලැයිස්තුව
const products = [
    { id: "101", name: "Levindra Purple Bottle", price: 850, image: "images/IMG_20260108_151626_797.jpg" },
    { id: "102", name: "Levindra Sport Black", price: 1100, image: "images/IMG_20260108_151626_500.jpg" }
];

function displayProducts() {
    const grid = document.getElementById('product-display');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="goToDetails('${p.id}')">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>Rs. ${p.price}</p>
            <button class="add-to-cart">Add to Cart</button>
        </div>
    `).join('');
}

// ක්ලික් කළ විට details පිටුවට ID එක රැගෙන යාම
function goToDetails(id) {
    window.location.href = `product-details.html?id=${id}`;
}

displayProducts();

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
    filterProducts('Bottles'); // පටන් ගන්න කොට Bottles පෙන්වයි
});

function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authUI = document.getElementById('auth-ui');
    
    if (user) {
        const profilePicUrl = user.profilePic ? user.profilePic : 'images/default-avatar.png';
        
        authUI.innerHTML = `
            <div class="profile-only-section">
                <a href="account.html">
                    <img src="${profilePicUrl}" class="nav-profile-img-standalone" title="Go to My Account">
                </a>
            </div>
        `;
    } else {
        authUI.innerHTML = `
            <a href="auth.html" class="nav-btn-login" style="background: white; color: var(--main-purple); padding: 8px 20px; border-radius: 50px; text-decoration: none; font-weight: 600;">Login</a>
        `;
    }
}

let currentOpenCat = ""; 

function showSub(cat) {
    const subBar = document.getElementById('sub-nav-bar');
    
    // Toggle Logic
    if (currentOpenCat === cat) {
        subBar.style.display = "none";
        currentOpenCat = "";
        return;
    }

    const subData = {
        'Shoes': ['Mens', 'Ladies', 'Students'],
        'Books': ['CR', 'EX'],
        'Bags': ['Boys', 'Girls', 'Ladies'],
        'Bottles': []
    };

    const subs = subData[cat] || [];
    
    // Sub-categories නැතිනම් කෙලින්ම Filter කරන්න
    if (subs.length === 0) {
        subBar.style.display = "none";
        currentOpenCat = "";
        filterProducts(cat); 
        return;
    }

    // showSub function එක ඇතුළත මේක දාන්න (event එක pass කරලා තියෙන්න ඕනේ)
const rect = event.target.getBoundingClientRect();
subBar.style.left = `${rect.left + (rect.width / 2)}px`;

    subBar.innerHTML = "";
    subBar.style.display = "flex";
    currentOpenCat = cat;

    subs.forEach(s => {
        const btn = document.createElement('button');
        btn.innerText = s;
        btn.className = 'sub-item-btn';
        btn.onclick = () => {
            filterProducts(cat, s);
            // බටන් එකක් එබූ පසු sub-menu එක වැසීමට ඕනේ නම්:
            // subBar.style.display = "none";
            // currentOpenCat = "";
        };
        subBar.appendChild(btn);
    });
}
// වෙනත් තැනක් (Books/Bottles) එබූ විට sub bar එක ඉබේම වැසීමට
function filterProducts(mainCat, subCat = null) {
    if(!subCat) {
        document.getElementById('sub-nav-bar').style.display = "none";
        currentOpenCat = "";
    }

    // පිටුවේ වෙනත් තැනක් ක්ලික් කළ විට Hide කිරීම
document.addEventListener('click', function(event) {
    const container = document.getElementById('vertical-sub-container');
    const isClickInside = container.contains(event.target);
    const isClickOnMainBtn = event.target.getAttribute('onclick') && event.target.getAttribute('onclick').includes('toggleSubMenu');

    if (!isClickInside && !isClickOnMainBtn) {
        container.style.display = 'none';
    }
});
    
    // කලින් තිබුණු ඉතිරි filterProducts කේතය මෙතැනින් පල්ලෙහාට තබන්න...
    const filtered = products.filter(p => p.category === mainCat);
    const root = document.getElementById('product-display');
    root.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p class="purple-text"><b>Rs. ${p.price}</b></p>
            <button onclick="addToCart(${p.id})" class="btn-primary">Add to Cart</button>
        </div>
    `).join('');
}


function filterProducts(mainCat, subCat = null) {
    if(!subCat) document.getElementById('sub-nav-bar').style.display = "none";
    const filtered = products.filter(p => p.category === mainCat);
    const root = document.getElementById('product-display');
    root.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p class="purple-text"><b>Rs. ${p.price}</b></p>
            <button onclick="addToCart(${p.id})" class="btn-primary">Add to Cart</button>
        </div>
    `).join('');
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('levindra_cart')) || [];
    let product = products.find(p => p.id === id);
    
    // Product එක කලින් තියෙනවාද බලලා quantity වැඩි කරනවා
    let existing = cart.find(item => item.id === id);
    if(existing) {
        existing.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    localStorage.setItem('levindra_cart', JSON.stringify(cart));
    updateCartUI();

    // පරණ alert එක වෙනුවට අලුත් toast එක පෙන්වීම
    showToast(product.name + " added to cart!"); 
}

// Toast එක පෙන්වන function එක (මෙයත් ඔයාගේ script එකේ තිබිය යුතුයි)
function showToast(message) {
    const toast = document.getElementById("cart-toast");
    toast.innerText = message; // බඩුවේ නම සමඟ පණිවිඩය වෙනස් කරයි
    toast.className = "toast show";
    
    setTimeout(function() { 
        toast.className = toast.className.replace("toast show", "toast"); 
    }, 3000);
}

function updateCartUI() {
    let cart = JSON.parse(localStorage.getItem('levindra_cart')) || [];
    let count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    let total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    
    if(document.getElementById('cart-count')) document.getElementById('cart-count').innerText = count;
    if(document.getElementById('total-price')) document.getElementById('total-price').innerText = total;
}
function togglePaymentFields() {
    const method = document.getElementById('paymentMethod').value;
    document.getElementById('cod-fields').style.display = method === 'cod' ? 'block' : 'none';
    document.getElementById('card-fields').style.display = method === 'card' ? 'block' : 'none';
}

// Format Card Number
document.getElementById('cardNumber').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
});

function confirmOrder() {
    // 1. Order ID සහ අවශ්‍ය දත්ත ලබාගැනීම
    const orderId = "LEV-" + Math.floor(1000 + Math.random() * 9000);
    const paymentMethod = document.getElementById('payment-method').value; // HTML එකේ ID එක මෙසේ විය යුතුයි
    const nameField = document.getElementById('shipName');
    const name = nameField ? nameField.value : "Customer";
    const totalField = document.getElementById('total-price');
    const total = totalField ? totalField.innerText : "0";

    // 2. Card Payment ද නැද්ද කියා පරීක්ෂා කිරීම
    if (paymentMethod === "CARD") {
        // --- CARD PAYMENT LOGIC ---
        alert("Redirecting to Secure Payment Gateway... (PayHere/Visa)");
        
        // සැබෑ Payment Gateway එකක් සම්බන්ධ කරන විට එම කේතය මෙතනට පැමිණේ.
        // උදාහරණයක් ලෙස: payhere.startPayment(paymentObject);
        
        return; // Card payment නම් මෙතනින් නවතින්න (WhatsApp යන්න එපා)
    }

    // 3. CASH ON DELIVERY (COD) නම් - දැනට ඇති Checkout එක වසන්න
    const checkout = document.getElementById('checkout-modal');
    if (checkout) {
        checkout.style.display = 'none';
    }

    // 4. Success Modal එක පෙන්වීම
    const success = document.getElementById('success-modal');
    if (success) {
        success.style.display = 'flex';
        document.getElementById('display-order-id').innerText = orderId;
        
        // 5. WhatsApp එකට Order විස්තර යැවීම
        const whatsappBtn = document.getElementById('whatsapp-btn');
        whatsappBtn.onclick = function() {
            const phone = "94703720132"; 
            const message = `Hello Levindra! %0Aඅලුත් ඇණවුමක් තිබේ (COD).%0A%0A*Order ID:* ${orderId}%0A*Customer:* ${name}%0A*Total:* Rs. ${total}%0A%0AKindly confirm my order.`;
            window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
        };
    } else {
        alert("Error: Success Modal එක හඳුනාගත නොහැක.");
    }
}
function showProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    document.getElementById('u-name').innerText = user.name;
    document.getElementById('u-email').innerText = user.email;
    document.getElementById('u-date').innerText = user.joinedDate || "N/A";
    document.getElementById('user-profile-section').style.display = 'block';
}

function closeProfile() { document.getElementById('user-profile-section').style.display = 'none'; }
function showCheckout() { document.getElementById('checkout-modal').style.display = 'flex'; }
function closeCheckout() { document.getElementById('checkout-modal').style.display = 'none'; }
function logout() { localStorage.removeItem('currentUser'); location.reload(); }

const subCategories = {
    'Books': ['Educational', 'Novels'],
    'Shoes': ['Mens-Shoes', 'Ladies-Shoes', 'School-Shoes'],
    'Bags': ['Backpacks', 'School-Bags']
};

function toggleSubMenu(category, event) {
    event.preventDefault();
    const container = document.getElementById('vertical-sub-container');
    
    // දැනට තියෙන ඒවා මකා අලුත් ඒවා එකතු කිරීම
    container.innerHTML = subCategories[category].map(sub => 
        `<button class="sub-item-btn" onclick="filterBySub('${sub}')">${sub}</button>`
    ).join('');

    // ක්ලික් කළ තැනට යටින් Menu එක තැබීම
    const rect = event.target.getBoundingClientRect();
    container.style.top = (rect.bottom + window.scrollY) + "px";
    container.style.left = rect.left + "px";
    container.style.display = "flex";
}

// පිටුවේ වෙනත් තැනක් ක්ලික් කළ විට Hide කිරීම
document.addEventListener('click', function(event) {
    const container = document.getElementById('vertical-sub-container');
    const isClickInside = container.contains(event.target);
    const isClickOnMainBtn = event.target.getAttribute('onclick') && event.target.getAttribute('onclick').includes('toggleSubMenu');

    if (!isClickInside && !isClickOnMainBtn) {
        container.style.display = 'none';
    }
});

// බඩු පෙරීම (Filtering)
function filterBySub(sub) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(card => {
        if (card.classList.contains(sub)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    document.getElementById('vertical-sub-container').style.display = 'none';
}

window.addEventListener('scroll', function() {
    let section = document.querySelector('.about-animated-section');
    let value = window.scrollY;
    
    // Scroll එක අනුව Content එක පොඩ්ඩක් Blur කරනවා හෝ පැහැදිලි කරනවා
    if (value > 500) {
        section.style.filter = "blur(" + (value - 500) / 100 + "px)";
    } else {
        section.style.filter = "blur(0px)";
    }
});