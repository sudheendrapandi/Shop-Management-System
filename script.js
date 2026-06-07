
let items = [];
let cart = [];

const sampleItems = [
    {
        id: 1,
        name: 'Coca-Cola',
        category: 'Drinks',
        price: 40,
        quantity: 50,
        description: 'Refreshing cola drink - 250ml',
        image: 'https://images.unsplash.com/photo-1554866585-acbb2f46f34a?w=300&h=300&fit=crop'
    },
    {
        id: 2,
        name: 'Pepsi',
        category: 'Drinks',
        price: 40,
        quantity: 45,
        description: 'Popular cola drink - 250ml',
        image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=300&h=300&fit=crop'
    },
    {
        id: 3,
        name: 'Orange Juice',
        category: 'Drinks',
        price: 60,
        quantity: 30,
        description: 'Fresh orange juice - 200ml',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd1f04b8?w=300&h=300&fit=crop'
    },
    {
        id: 4,
        name: 'Burger',
        category: 'Food',
        price: 150,
        quantity: 25,
        description: 'Delicious beef burger with cheese',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop'
    },
    {
        id: 5,
        name: 'Pizza',
        category: 'Food',
        price: 200,
        quantity: 20,
        description: 'Margherita pizza - 1 slice',
        image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=300&fit=crop'
    },
    {
        id: 6,
        name: 'Fries',
        category: 'Food',
        price: 80,
        quantity: 40,
        description: 'Crispy french fries',
        image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd6b6b3?w=300&h=300&fit=crop'
    },
    {
        id: 7,
        name: 'Fried Chicken',
        category: 'Food',
        price: 180,
        quantity: 15,
        description: 'Spicy fried chicken - 3 pieces',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 8,
        name: 'Mango Shake',
        category: 'Drinks',
        price: 75,
        quantity: 35,
        description: 'Creamy mango milkshake',
        image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300&h=300&fit=crop'
    },
    {
        id: 9,
        name: 'Apple Juice',
        category: 'Drinks',
        price: 70,
        quantity: 40,
        description: 'Fresh apple juice - 200ml',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd1f04b8?w=300&h=300&fit=crop'
    },
    {
        id: 10,
        name: 'Carrot Juice',
        category: 'Drinks',
        price: 65,
        quantity: 35,
        description: 'Healthy carrot juice - 200ml',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd1f04b8?w=300&h=300&fit=crop'
    },
    {
        id: 11,
        name: 'Watermelon Juice',
        category: 'Drinks',
        price: 80,
        quantity: 30,
        description: 'Refreshing watermelon juice - 250ml',
        image: 'https://images.unsplash.com/photo-1553530666-ba953a5ad039?w=300&h=300&fit=crop'
    },
    {
        id: 12,
        name: 'Dosa',
        category: 'South Indian',
        price: 120,
        quantity: 25,
        description: 'Crispy South Indian dosa with sambar and chutney',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 13,
        name: 'Idli',
        category: 'South Indian',
        price: 60,
        quantity: 40,
        description: 'Soft steamed idli - 2 pieces with sambar and chutney',
        image: 'https://images.unsplash.com/photo-1589301168207-a5c0b6b5b5c0?w=300&h=300&fit=crop'
    },
    {
        id: 14,
        name: 'Sambar',
        category: 'South Indian',
        price: 80,
        quantity: 30,
        description: 'Traditional South Indian vegetable sambar - bowl',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 15,
        name: 'Uttapam',
        category: 'South Indian',
        price: 100,
        quantity: 20,
        description: 'Spiced South Indian uttapam with toppings',
        image: 'https://images.unsplash.com/photo-1589301168207-a5c0b6b5b5c0?w=300&h=300&fit=crop'
    },
    {
        id: 16,
        name: 'Medu Vada',
        category: 'South Indian',
        price: 50,
        quantity: 35,
        description: 'Crispy fried vada - 2 pieces with sambar',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 17,
        name: 'Upma',
        category: 'South Indian',
        price: 70,
        quantity: 30,
        description: 'Savory semolina upma with vegetables',
        image: 'https://images.unsplash.com/photo-1589301168207-a5c0b6b5b5c0?w=300&h=300&fit=crop'
    },
    {
        id: 18,
        name: 'Masala Dosa',
        category: 'South Indian',
        price: 140,
        quantity: 25,
        description: 'Spicy dosa with potato masala filling',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 19,
        name: 'Appam',
        category: 'South Indian',
        price: 90,
        quantity: 28,
        description: 'Soft fluffy appam with curry',
        image: 'https://images.unsplash.com/photo-1589301168207-a5c0b6b5b5c0?w=300&h=300&fit=crop'
    },
    {
        id: 20,
        name: 'Puri',
        category: 'South Indian',
        price: 55,
        quantity: 40,
        description: 'Deep fried puri - 2 pieces with chana masala',
        image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda1ec?w=300&h=300&fit=crop'
    },
    {
        id: 21,
        name: 'Biryani',
        category: 'South Indian',
        price: 200,
        quantity: 20,
        description: 'Fragrant basmati rice biryani with spiced meat and vegetables',
        image: 'https://images.unsplash.com/photo-1633353255282-896ae5883c6f?w=300&h=300&fit=crop'
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadItemsFromStorage();
    if (items.length === 0) {
        items = [...sampleItems];
        saveItemsToStorage();
    }
    
    loadCartFromStorage();
    setupEventListeners();
    displayItems();
    updateCartCount();
});

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchSection(this.dataset.section);
        });
    });

    // Form submissions
    document.getElementById('addItemForm').addEventListener('submit', handleAddItem);
    document.getElementById('paymentForm').addEventListener('submit', handlePayment);

    // Payment method change
    document.getElementById('paymentMethod').addEventListener('change', showPaymentFields);

    // Search and filter
    document.getElementById('searchInput').addEventListener('input', filterItems);
    document.getElementById('categoryFilter').addEventListener('change', filterItems);
}

// Storage Functions
function saveItemsToStorage() {
    localStorage.setItem('shopItems', JSON.stringify(items));
}

function loadItemsFromStorage() {
    const stored = localStorage.getItem('shopItems');
    items = stored ? JSON.parse(stored) : [];
}

function saveCartToStorage() {
    localStorage.setItem('shopCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const stored = localStorage.getItem('shopCart');
    cart = stored ? JSON.parse(stored) : [];
}

// Section Navigation
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    
    // Mark button as active
    event.target.classList.add('active');
    
    // Update specific sections
    if (sectionName === 'cart') {
        displayCart();
    } else if (sectionName === 'checkout') {
        displayCheckout();
    }
}

// Display Items in Inventory
function displayItems(itemsToDisplay = items) {
    const container = document.getElementById('itemsContainer');
    container.innerHTML = '';
    
    if (itemsToDisplay.length === 0) {
        document.getElementById('emptyMessage').style.display = 'block';
        return;
    }
    
    document.getElementById('emptyMessage').style.display = 'none';
    
    itemsToDisplay.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <img src="${item.image || 'https://via.placeholder.com/300x200?text=No+Image'}" 
                 alt="${item.name}" class="item-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <span class="item-category">${item.category}</span>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-price">₹${item.price.toFixed(2)}</div>
                <div class="item-stock ${item.quantity < 10 ? 'stock-low' : ''}">
                    Stock: ${item.quantity} ${item.quantity < 10 ? '⚠️ Low Stock' : ''}
                </div>
                <div class="item-actions">
                    <button class="btn btn-primary" onclick="addToCart(${item.id})">Add to Cart</button>
                    <button class="btn btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Filter Items
function filterItems() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    
    const filtered = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                            item.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || item.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });
    
    displayItems(filtered);
}

// Add Item
function handleAddItem(e) {
    e.preventDefault();
    
    const name = document.getElementById('itemName').value;
    const category = document.getElementById('itemCategory').value;
    const price = parseFloat(document.getElementById('itemPrice').value);
    const quantity = parseInt(document.getElementById('itemQuantity').value);
    const image = document.getElementById('itemImage').value;
    const description = document.getElementById('itemDescription').value;
    
    const newItem = {
        id: Date.now(),
        name,
        category,
        price,
        quantity,
        image,
        description: description || 'No description'
    };
    
    items.push(newItem);
    saveItemsToStorage();
    
    // Reset form
    e.target.reset();
    
    // Show success message
    showNotification(`✅ "${name}" added successfully!`);
    
    // Switch to inventory
    setTimeout(() => {
        switchToSection('inventory');
        displayItems();
    }, 1000);
}

// Delete Item
function deleteItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        const item = items.find(i => i.id === id);
        items = items.filter(i => i.id !== id);
        saveItemsToStorage();
        
        showNotification(`🗑️ "${item.name}" deleted!`);
        displayItems();
    }
}

// Add to Cart
function addToCart(id) {
    const item = items.find(i => i.id === id);
    
    if (!item || item.quantity <= 0) {
        showNotification('❌ This item is out of stock!');
        return;
    }
    
    const existingCartItem = cart.find(c => c.id === id);
    
    if (existingCartItem) {
        if (existingCartItem.cartQuantity < item.quantity) {
            existingCartItem.cartQuantity++;
        } else {
            showNotification('⚠️ Cannot add more - limited stock!');
            return;
        }
    } else {
        cart.push({
            ...item,
            cartQuantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    showNotification(`✅ "${item.name}" added to cart!`);
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.cartQuantity, 0);
    document.querySelector('.cart-count').textContent = `(${totalItems})`;
}

// Display Cart
function displayCart() {
    loadCartFromStorage();
    updateCartCount();
    
    const cartTable = document.getElementById('cartTable');
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        cartTable.style.display = 'none';
        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }
    
    cartTable.style.display = 'table';
    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';
    
    cartItems.innerHTML = '';
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        const total = item.price * item.cartQuantity;
        subtotal += total;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>
                <div class="quantity-control">
                    <button onclick="updateCartQuantity(${index}, -1)">-</button>
                    <input type="number" class="quantity-input" value="${item.cartQuantity}" readonly>
                    <button onclick="updateCartQuantity(${index}, 1)">+</button>
                </div>
            </td>
            <td>₹${total.toFixed(2)}</td>
            <td>
                <button class="btn btn-danger" onclick="removeFromCart(${index})">Remove</button>
            </td>
        `;
        cartItems.appendChild(row);
    });
    
    const total = subtotal;
    
    document.getElementById('totalItems').textContent = cart.reduce((sum, item) => sum + item.cartQuantity, 0);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Update Cart Quantity
function updateCartQuantity(index, change) {
    const newQuantity = cart[index].cartQuantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    if (newQuantity > cart[index].quantity) {
        showNotification('⚠️ Cannot exceed available stock!');
        return;
    }
    
    cart[index].cartQuantity = newQuantity;
    saveCartToStorage();
    displayCart();
}

// Remove from Cart
function removeFromCart(index) {
    const itemName = cart[index].name;
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartCount();
    displayCart();
    showNotification(`✅ "${itemName}" removed from cart!`);
}

// Display Checkout
function displayCheckout() {
    loadCartFromStorage();
    
    const checkoutSummary = document.getElementById('checkoutSummary');
    
    if (cart.length === 0) {
        checkoutSummary.innerHTML = '<p>Your cart is empty. Add items to checkout!</p>';
        return;
    }
    
    let subtotal = 0;
    let summaryHTML = '<table style="width: 100%; margin: 15px 0;"><tr style="border-bottom: 1px solid #ddd;"><td>Item</td><td style="text-align: right;">Total</td></tr>';
    
    cart.forEach(item => {
        const total = item.price * item.cartQuantity;
        subtotal += total;
        summaryHTML += `<tr><td>${item.name} x${item.cartQuantity}</td><td style="text-align: right;">₹${total.toFixed(2)}</td></tr>`;
    });
    
    const grandTotal = subtotal;
    
    summaryHTML += `
        <tr style="background: #f0f0f0;">
            <td><strong>Total Amount</strong></td>
            <td style="text-align: right;"><strong style="color: #764ba2; font-size: 1.1em;">₹${grandTotal.toFixed(2)}</strong></td>
        </tr>
    </table>`;
    
    checkoutSummary.innerHTML = summaryHTML;
    
    // Store total for payment processing
    document.getElementById('paymentForm').dataset.totalAmount = grandTotal.toFixed(2);
}

// Show Payment Fields
function showPaymentFields() {
    const method = document.getElementById('paymentMethod').value;
    document.getElementById('cardPayment').style.display = method === 'Card' ? 'block' : 'none';
    document.getElementById('upiPayment').style.display = method === 'UPI' ? 'block' : 'none';
}

// Handle Payment
function handlePayment(e) {
    e.preventDefault();
    
    const customerName = document.getElementById('customerName').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    const totalAmount = document.getElementById('paymentForm').dataset.totalAmount;
    
    // Validation
    if (!paymentMethod) {
        showNotification('❌ Please select a payment method!');
        return;
    }
    
    if (paymentMethod === 'Card') {
        const cardNumber = document.getElementById('cardNumber').value;
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;
        
        if (!cardNumber || !cardExpiry || !cardCVV) {
            showNotification('❌ Please fill all card details!');
            return;
        }
        
        if (cardNumber.length !== 16) {
            showNotification('❌ Invalid card number!');
            return;
        }
    }
    
    if (paymentMethod === 'UPI') {
        const upiId = document.getElementById('upiId').value;
        if (!upiId) {
            showNotification('❌ Please enter UPI ID!');
            return;
        }
    }
    
    // Process Payment
    processPayment(customerName, customerPhone, paymentMethod, totalAmount);
}

// Process Payment
function processPayment(name, phone, method, amount) {
    // Simulate payment processing
    const orderId = 'ORD' + Date.now();
    
    // Update inventory
    cart.forEach(cartItem => {
        const item = items.find(i => i.id === cartItem.id);
        if (item) {
            item.quantity -= cartItem.cartQuantity;
        }
    });
    
    saveItemsToStorage();
    
    // Save order to localStorage
    const order = {
        orderId,
        customerName: name,
        customerPhone: phone,
        paymentMethod: method,
        totalAmount: amount,
        items: cart,
        date: new Date().toLocaleString(),
        status: 'Completed'
    };
    
    const orders = JSON.parse(localStorage.getItem('shopOrders') || '[]');
    orders.push(order);
    localStorage.setItem('shopOrders', JSON.stringify(orders));
    
    // Show success modal
    showSuccessModal(orderId, name, amount, method);
}

// Show Success Modal
function showSuccessModal(orderId, name, amount, method) {
    const message = `
        <strong>Order ID:</strong> ${orderId}<br><br>
        <strong>Customer:</strong> ${name}<br>
        <strong>Amount:</strong> ₹${amount}<br>
        <strong>Payment Method:</strong> ${method}<br><br>
        Thank you for your purchase!
    `;
    
    document.getElementById('successMessage').innerHTML = message;
    document.getElementById('successModal').style.display = 'flex';
}

// Close Modal
function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}

// Handle Order Complete
function handleOrderComplete() {
    closeModal();
    clearCart();
    switchToSection('inventory');
}

// Clear Cart
function clearCart() {
    cart = [];
    localStorage.removeItem('shopCart');
    updateCartCount();
    showNotification('🗑️ Cart cleared!');
}

// Switch Section Helper
function switchToSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(sectionName).classList.add('active');
    
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        if (btn.dataset.section === sectionName) {
            btn.classList.add('active');
        }
    });
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 999;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
        color: #333;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize cart count on load
updateCartCount();
