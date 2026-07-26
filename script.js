// ===== RENTAL CART DATA =====
let cart = [];
let total = 0;

// ===== ADD TO CART FROM FLEET CARDS =====
function addToCart(motor, hourly, daily) {
    // Check if motor already in cart
    let existing = cart.find(item => item.name === motor);
    if (existing) {
        alert(`${motor} is already in your cart!`);
        return;
    }

    // Ask user for duration preference
    let durationType = confirm("Press OK for Hourly rental, Cancel for Daily rental")
        ? 'hourly'
        : 'daily';

    let qty = parseInt(prompt(`Enter number of ${durationType === 'hourly' ? 'hours' : 'days'} (min 1):`, '1'));
    if (!qty || qty < 1) qty = 1;

    let price = durationType === 'hourly' ? hourly : daily;
    let itemTotal = price * qty;

    let item = {
        name: motor,
        price: price,
        qty: qty,
        durationType: durationType,
        itemTotal: itemTotal
    };

    cart.push(item);
    total += itemTotal;
    renderCart();
}

// ===== BOOK FROM FORM =====
function bookNow() {
    let name = document.getElementById('custName').value.trim();
    let contact = document.getElementById('custContact').value.trim();
    let vehicle = document.getElementById('vehicleSelect');
    let vehicleName = vehicle.value;
    let durationType = document.getElementById('durationType').value;
    let startDate = document.getElementById('startDate').value;
    let qty = parseInt(document.getElementById('durationQty').value);

    // Validation
    if (!name) { alert('Please enter your name.'); return; }
    if (!contact) { alert('Please enter your contact number.'); return; }
    if (!vehicleName) { alert('Please select a motorcycle.'); return; }
    if (!startDate) { alert('Please select a start date.'); return; }
    if (!qty || qty < 1) { alert('Please enter a valid duration.'); return; }

    // Get price from selected option
    let selectedOption = vehicle.options[vehicle.selectedIndex];
    let hourly = parseFloat(selectedOption.getAttribute('data-hourly'));
    let daily = parseFloat(selectedOption.getAttribute('data-daily'));
    let price = durationType === 'hourly' ? hourly : daily;
    let itemTotal = price * qty;

    // Check duplicates
    if (cart.find(item => item.name === vehicleName)) {
        alert(`${vehicleName} is already in your cart!`);
        return;
    }

    let item = {
        name: vehicleName,
        price: price,
        qty: qty,
        durationType: durationType,
        startDate: startDate,
        customer: name,
        contact: contact,
        itemTotal: itemTotal
    };

    cart.push(item);
    total += itemTotal;
    renderCart();

    // Clear form fields (except name/contact in case same customer)
    document.getElementById('vehicleSelect').value = '';
    document.getElementById('durationType').value = 'hourly';
    document.getElementById('startDate').value = '';
    document.getElementById('durationQty').value = '1';

    alert(`✅ ${vehicleName} added to cart!`);
}

// ===== RENDER CART =====
function renderCart() {
    let cartList = document.getElementById('cart');
    let totalSpan = document.getElementById('total');
    let emptyMsg = document.getElementById('emptyCartMsg');

    cartList.innerHTML = '';

    if (cart.length === 0) {
        emptyMsg.style.display = 'block';
        totalSpan.textContent = '0.00';
        return;
    }

    emptyMsg.style.display = 'none';

    cart.forEach((item, index) => {
        let li = document.createElement('li');
        let durationLabel = item.durationType === 'hourly' ? 'hr(s)' : 'day(s)';
        let startInfo = item.startDate ? ` 📅 ${item.startDate}` : '';

        li.innerHTML = `
            <span>
                <strong>🏍️ ${item.name}</strong><br>
                <small>${item.qty} ${durationLabel} × $${item.price.toFixed(2)} ${startInfo}</small>
            </span>
            <span>
                <strong>$${item.itemTotal.toFixed(2)}</strong>
                <button class="btn-remove" onclick="removeItem(${index})">✕</button>
            </span>
        `;
        cartList.appendChild(li);
    });

    totalSpan.textContent = total.toFixed(2);
}

// ===== REMOVE ITEM =====
function removeItem(index) {
    total -= cart[index].itemTotal;
    cart.splice(index, 1);
    renderCart();
}

// ===== CLEAR CART =====
function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty!');
        return;
    }
    if (confirm('Clear all items from cart?')) {
        cart = [];
        total = 0;
        renderCart();
    }
}

// ===== CHECKOUT / COMPLETE RENTAL =====
function checkout() {
    if (cart.length === 0) {
        alert('🛵 Your rental cart is empty! Add a motorcycle first.');
        return;
    }

    let summary = cart.map(item => {
        let durationLabel = item.durationType === 'hourly' ? 'hour(s)' : 'day(s)';
        let startInfo = item.startDate ? `\n     📅 Start: ${item.startDate}` : '';
        let custInfo = item.customer ? `\n     👤 ${item.customer} | 📞 ${item.contact}` : '';
        return `🏍️ ${item.name}\n     ${item.qty} ${durationLabel} × $${item.price.toFixed(2)}${startInfo}${custInfo}\n     💰 $${item.itemTotal.toFixed(2)}`;
    }).join('\n\n');

    let customerInfo = '';
    if (cart[0].customer) {
        customerInfo = `\n👤 Customer: ${cart[0].customer}\n📞 Contact: ${cart[0].contact}\n`;
    }

    let message = `🚦 CARLO RENTAL MOTOR - Rental Summary 🚦\n${customerInfo}\n${summary}\n\n━━━━━━━━━━━━━━━━━━\n💰 TOTAL: $${total.toFixed(2)}\n━━━━━━━━━━━━━━━━━━\n\n✅ Thank you for choosing Carlo Rental Motor!\nRide safe! 🏍️`;

    alert(message);

    // Reset cart
    cart = [];
    total = 0;
    renderCart();

    // Clear customer fields
    document.getElementById('custName').value = '';
    document.getElementById('custContact').value = '';
}

// ===== MOBILE MENU TOGGLE =====
function toggleMenu() {
    let nav = document.getElementById('navLinks');
    nav.classList.toggle('active');
}

// ===== SET MIN DATE TO TODAY =====
document.addEventListener('DOMContentLoaded', function () {
    let dateInput = document.getElementById('startDate');
    if (dateInput) {
        let today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        dateInput.value = today;
    }
});

