/* ===== assets/js/options-data.js ===== */
// options-data.js - Single source of truth for product option values
var productOptions = {
    variationTypes: [
        { id: 1, name: 'Size' },
        { id: 2, name: 'Weight' },
        { id: 3, name: 'Packaging' }
    ],
    categories: [
        { id: 1, name: 'Grains & Pulses' },
        { id: 2, name: 'Oil & Fats' },
        { id: 3, name: 'Spices' },
        { id: 4, name: 'Essentials' },
        { id: 5, name: 'Beverages' }
    ],
    subCategories: [
        { id: 1, name: 'Rice', categoryName: 'Grains & Pulses' },
        { id: 2, name: 'Lentils', categoryName: 'Grains & Pulses' },
        { id: 3, name: 'Wheat', categoryName: 'Grains & Pulses' }
    ],
    brands: [
        { id: 1, name: 'Fresh' },
        { id: 2, name: 'Bashundhara' },
        { id: 3, name: 'ACI' },
        { id: 4, name: 'Radhuni' },
        { id: 5, name: 'Molla' }
    ],
    units: [
        { id: 1, name: 'KG' },
        { id: 2, name: 'Liter' },
        { id: 3, name: 'Pack' },
        { id: 4, name: 'Box' },
        { id: 5, name: 'Carton' }
    ]
};

var nextOptionId = 100;

function getOptionNames(key) {
    return (productOptions[key] || []).map(function (o) { return o.name; });
}

function getOptionId(key, name) {
    var arr = productOptions[key] || [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].name === name) return arr[i].id;
    }
    return null;
}

function addOption(key, name) {
    var arr = productOptions[key] || [];
    productOptions[key] = arr;
    arr.push({ id: ++nextOptionId, name: name });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}

function removeOption(key, id) {
    var arr = productOptions[key] || [];
    productOptions[key] = arr.filter(function (o) { return o.id !== id; });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}

function addSubCategory(name, categoryName) {
    productOptions.subCategories = productOptions.subCategories || [];
    productOptions.subCategories.push({ id: ++nextOptionId, name: name, categoryName: categoryName || '' });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}


/* ===== assets/js/main.js ===== */
document.addEventListener('DOMContentLoaded', function () {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    /* ===== Sidebar Mobile Backdrop ===== */
    var sidebar = document.querySelector('.sidebar');
    var backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar && backdrop) {
        sidebar.addEventListener('shown.bs.collapse', function () {
            backdrop.classList.add('show');
        });
        sidebar.addEventListener('hidden.bs.collapse', function () {
            backdrop.classList.remove('show');
        });
        backdrop.addEventListener('click', function () {
            var bsCollapse = bootstrap.Collapse.getOrCreateInstance(sidebar);
            bsCollapse.hide();
        });
    }

    setTimeout(function () {
        var alerts = document.querySelectorAll('.alert-dismissible');
        alerts.forEach(function (alert) {
            var bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 5000);

    const pageButtons = document.querySelectorAll('.page-btn');
    pageButtons.forEach(button => {
        button.addEventListener('click', function () {
            if (!this.disabled && !this.classList.contains('active') && !this.querySelector('i')) {
                pageButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
});

/* ===== assets/js/admin.js ===== */
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.password-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = document.getElementById(this.getAttribute('data-toggle'));
            var icon = this.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('bi-eye');
                icon.classList.add('bi-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            }
        });
    });
});

/* ===== Cart Page Rendering ===== */
function renderFullCart() {
    var container = document.getElementById('fullCartItems');
    if (!container) return;
    loadCart();
    if (cartItems.length === 0) {
        container.innerHTML = '<div class="text-center py-5"><i class="bi bi-cart3 display-1 text-muted"></i><h4 class="mt-3">Your cart is empty</h4><a href="catalog.html" class="btn btn-primary mt-3">Start Shopping</a></div>';
        var summary = document.querySelector('.summary-card');
        if (summary) summary.style.display = 'none';
        return;
    }
    var html = '';
    var total = 0;
    var totalQty = 0;
    for (var i = 0; i < cartItems.length; i++) {
        var item = cartItems[i];
        var itemTotal = item.price * item.quantity;
        total += itemTotal;
        totalQty += item.quantity;
        html += '<div class="cart-item" data-index="' + i + '">' +
            '<div class="cart-item-image"><img src="' + item.image + '" alt="' + item.name + '"></div>' +
            '<div class="cart-item-details">' +
                '<div class="cart-item-name">' + item.name + '</div>' +
                '<div class="cart-item-price">\u09F3' + item.price.toLocaleString() + ' per unit</div>' +
            '</div>' +
            '<div class="qty-control"><div class="qty-input-group">' +
                '<button class="cart-qty-btn" data-index="' + i + '" data-delta="-1">\u2212</button>' +
                '<input type="number" value="' + item.quantity + '" min="1" class="cart-qty-input" data-index="' + i + '">' +
                '<button class="cart-qty-btn" data-index="' + i + '" data-delta="1">+</button>' +
            '</div></div>' +
            '<div class="cart-item-total">\u09F3' + itemTotal.toLocaleString() + '</div>' +
            '<div class="cart-item-remove"><button class="cart-remove-btn" data-index="' + i + '" title="Remove item"><i class="bi bi-trash"></i></button></div>' +
        '</div>';
    }
    container.innerHTML = html;
    var totalEl = document.getElementById('cartTotalAmount');
    if (totalEl) totalEl.textContent = '\u09F3' + total.toLocaleString();
    var subEl = document.getElementById('cartSubtotal');
    if (subEl) subEl.textContent = '\u09F3' + total.toLocaleString();
    var qtyEl = document.getElementById('cartTotalQty');
    if (qtyEl) qtyEl.textContent = totalQty + ' items';
    container.querySelectorAll('.cart-qty-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var idx = parseInt(this.getAttribute('data-index'));
            var delta = parseInt(this.getAttribute('data-delta'));
            loadCart();
            var newQty = cartItems[idx].quantity + delta;
            if (newQty < 1) { cartItems.splice(idx, 1); }
            else { cartItems[idx].quantity = newQty; }
            saveCart();
            updateCartBadge();
            renderFullCart();
            renderSidebarCart();
        });
    });
    container.querySelectorAll('.cart-qty-input').forEach(function (inp) {
        inp.addEventListener('change', function () {
            var idx = parseInt(this.getAttribute('data-index'));
            var val = parseInt(this.value);
            if (isNaN(val) || val < 1) val = 1;
            loadCart();
            cartItems[idx].quantity = val;
            saveCart();
            updateCartBadge();
            renderFullCart();
            renderSidebarCart();
        });
    });
    container.querySelectorAll('.cart-remove-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var idx = parseInt(this.getAttribute('data-index'));
            loadCart();
            cartItems.splice(idx, 1);
            saveCart();
            updateCartBadge();
            renderFullCart();
            renderSidebarCart();
        });
    });
}

function renderCheckoutSummary() {
    loadCart();
    var total = 0;
    var totalQty = 0;
    for (var i = 0; i < cartItems.length; i++) {
        total += cartItems[i].price * cartItems[i].quantity;
        totalQty += cartItems[i].quantity;
    }
    var qtyEl = document.getElementById('checkoutSubtotal');
    if (qtyEl) qtyEl.textContent = totalQty + ' items';
    var subEl = document.getElementById('checkoutSubtotalAmount');
    if (subEl) subEl.textContent = '\u09F3' + total.toLocaleString();
    var totalEl = document.getElementById('checkoutTotalAmount');
    if (totalEl) totalEl.textContent = '\u09F3' + total.toLocaleString();
}

if (document.getElementById('fullCartItems')) {
    document.addEventListener('DOMContentLoaded', renderFullCart);
}
if (document.getElementById('checkoutSubtotalAmount')) {
    document.addEventListener('DOMContentLoaded', renderCheckoutSummary);
}

document.getElementById('printInvoiceBtn')?.addEventListener('click', function () {
    window.print();
});

// Edit Role Modal
var editRoleModal = document.getElementById('editRoleModal');
if (editRoleModal) {
    editRoleModal.addEventListener('show.bs.modal', function (event) {
        var btn = event.relatedTarget;
        document.getElementById('editRoleName').value = btn.getAttribute('data-role-name') || '';
        document.getElementById('editPortal').value = btn.getAttribute('data-portal') || 'Admin Panel';
        document.getElementById('editUsers').value = btn.getAttribute('data-users') || 0;
        var perms = (btn.getAttribute('data-permissions') || '').split(',').map(function (p) { return p.trim(); });
        document.querySelectorAll('#editPermissions .form-check-input').forEach(function (cb) {
            cb.checked = perms.indexOf(cb.value) !== -1;
        });
    });
}

document.getElementById('saveRoleBtn')?.addEventListener('click', function () {
    var modalEl = document.getElementById('editRoleModal');
    var modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modal.hide();
    showToast('Role updated successfully!');
});

// Add Role form
document.getElementById('addRoleForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('New role created successfully!');
    window.location.href = 'settings.html';
});

// Profile form
document.getElementById('profileForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('Profile updated successfully!');
});

// Password form
document.getElementById('passwordForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('Password changed successfully!');
});

// Logout Modal - create dynamically if not in page
if (!document.getElementById('logoutModal')) {
    var modalHtml =
        '<div class="modal fade" id="logoutModal" tabindex="-1">' +
        '<div class="modal-dialog modal-dialog-centered modal-sm">' +
        '<div class="modal-content border-0 shadow">' +
        '<div class="modal-body text-center p-4">' +
        '<i class="bi bi-box-arrow-right text-danger display-5 mb-3 d-block"></i>' +
        '<h6 class="fw-bold">Ready to leave?</h6>' +
        '<p class="small text-muted mb-3">Are you sure you want to log out?</p>' +
        '<div class="d-flex gap-2 justify-content-center">' +
        '<button type="button" class="btn btn-sm btn-light" data-bs-dismiss="modal">Cancel</button>' +
        '<a href="../index.html" class="btn btn-sm btn-danger"><i class="bi bi-box-arrow-right me-1"></i>Logout</a>' +
        '</div></div></div></div></div>';
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// ============ Orders Management ============

function calcAmount(items) {
    var total = 0;
    items.forEach(function (i) { total += i.qty * i.price; });
    return total;
}
var ordersData = [
    { id: 7842, date: "May 24, 2026", wholesaler: "City Mart Wholesale", destination: "42 B.B. Avenue, Motijheel, Dhaka 1000", status: "Pending", payment: "Unpaid", items: [{ product: "Premium Miniket Rice (50kg)", qty: 2, price: 2450 }, { product: "Soybean Oil (5L)", qty: 5, price: 850 }, { product: "Masoor Dal (10kg)", qty: 1, price: 1100 }] },
    { id: 7841, date: "May 24, 2026", wholesaler: "Global Traders", destination: "15/1 New Market, Elephant Road, Dhaka 1205", status: "Packed", payment: "Unpaid", items: [{ product: "Coconut Oil (1L)", qty: 3, price: 650 }, { product: "Turmeric Powder (500g)", qty: 5, price: 220 }] },
    { id: 7840, date: "May 23, 2026", wholesaler: "City Mart Wholesale", destination: "42 B.B. Avenue, Motijheel, Dhaka 1000", status: "Confirmed", payment: "Paid", items: [{ product: "Basmati Rice Premium (25kg)", qty: 1, price: 3200 }] },
    { id: 7839, date: "May 23, 2026", wholesaler: "Star Enterprises", destination: "78 Gulshan Avenue, Dhaka 1212", status: "Delivered", payment: "Paid", items: [{ product: "Premium Miniket Rice (50kg)", qty: 1, price: 2450 }, { product: "Soybean Oil (5L)", qty: 3, price: 850 }] },
    { id: 7838, date: "May 22, 2026", wholesaler: "Global Traders", destination: "15/1 New Market, Elephant Road, Dhaka 1205", status: "Out for Delivery", payment: "Pending", items: [{ product: "Chickpea Dal (10kg)", qty: 2, price: 1350 }, { product: "Mustard Oil (2L)", qty: 3, price: 420 }] },
    { id: 7837, date: "May 22, 2026", wholesaler: "Prime Wholesale", destination: "56 Kawran Bazar, Dhaka 1215", status: "Pending", payment: "Unpaid", items: [{ product: "Premium Miniket Rice (50kg)", qty: 1, price: 2450 }, { product: "Coconut Oil (1L)", qty: 4, price: 650 }] },
    { id: 7836, date: "May 21, 2026", wholesaler: "City Mart Wholesale", destination: "42 B.B. Avenue, Motijheel, Dhaka 1000", status: "Delivered", payment: "Paid", items: [{ product: "Iodized Salt (1kg)", qty: 10, price: 35 }, { product: "Sugar (50kg Pack)", qty: 1, price: 2100 }] },
    { id: 7835, date: "May 21, 2026", wholesaler: "Metro Traders", destination: "23 Banani, Dhaka 1213", status: "Delivered", payment: "Paid", items: [{ product: "Masoor Dal (10kg)", qty: 1, price: 1100 }, { product: "Soybean Oil (5L)", qty: 2, price: 850 }] },
    { id: 7834, date: "May 20, 2026", wholesaler: "Global Traders", destination: "15/1 New Market, Elephant Road, Dhaka 1205", status: "Confirmed", payment: "Paid", items: [{ product: "Coriander Powder (500g)", qty: 5, price: 180 }, { product: "Chili Powder (500g)", qty: 3, price: 240 }] },
    { id: 7833, date: "May 20, 2026", wholesaler: "Star Enterprises", destination: "78 Gulshan Avenue, Dhaka 1212", status: "Packed", payment: "Pending", items: [{ product: "Basmati Rice Premium (25kg)", qty: 2, price: 3200 }, { product: "Coconut Oil (1L)", qty: 2, price: 650 }] },
    { id: 7832, date: "May 19, 2026", wholesaler: "Prime Wholesale", destination: "56 Kawran Bazar, Dhaka 1215", status: "Pending", payment: "Unpaid", items: [{ product: "Mustard Oil (2L)", qty: 5, price: 420 }] },
    { id: 7831, date: "May 19, 2026", wholesaler: "Metro Traders", destination: "23 Banani, Dhaka 1213", status: "Delivered", payment: "Paid", items: [{ product: "Chickpea Dal (10kg)", qty: 3, price: 1350 }, { product: "Turmeric Powder (500g)", qty: 5, price: 220 }] }
];

var currentFilter = 'All';
var currentPage = 1;
var itemsPerPage = 5;

function getStatusBadge(status) {
    var map = { 'Pending': 'bg-info-subtle text-info', 'Confirmed': 'bg-primary-subtle text-primary', 'Packed': 'bg-warning-subtle text-warning', 'Out for Delivery': 'bg-dark-subtle text-dark', 'Delivered': 'bg-success-subtle text-success' };
    return '<span class="badge ' + (map[status] || 'bg-secondary-subtle text-secondary') + ' status-badge">' + status + '</span>';
}

function getPaymentBadge(payment) {
    var map = { 'Paid': 'bg-success-subtle text-success', 'Pending': 'bg-warning-subtle text-warning', 'Unpaid': 'bg-secondary-subtle text-secondary' };
    return '<span class="badge ' + (map[payment] || 'bg-secondary-subtle text-secondary') + ' status-badge">' + payment + '</span>';
}

function getFilteredOrders() {
    if (currentFilter === 'All') return ordersData;
    return ordersData.filter(function (o) { return o.status === currentFilter; });
}

function renderOrders() {
    var tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    var filtered = getFilteredOrders();
    var start = (currentPage - 1) * itemsPerPage;
    var pageItems = filtered.slice(start, start + itemsPerPage);
    tbody.innerHTML = '';
    if (pageItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No orders found.</td></tr>';
        return;
    }
    pageItems.forEach(function (o) {
        var actionBtn = (o.status === 'Pending' || o.status === 'Confirmed')
            ? '<button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#orderDetailModal" data-order-id="' + o.id + '">Process</button>'
            : (o.status === 'Packed')
                ? '<button class="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#assignDeliveryModal" data-order-id="' + o.id + '">Assign Delivery</button>'
                : '<button class="btn btn-sm btn-light" disabled>Done</button>';
        tbody.innerHTML += '<tr data-status="' + o.status + '">' +
            '<td class="ps-4">#ORD-' + o.id + '</td>' +
            '<td>' + o.date + '</td>' +
            '<td>' + o.wholesaler + '</td>' +
            '<td>\u09F3' + calcAmount(o.items).toFixed(2) + '</td>' +
            '<td>' + getStatusBadge(o.status) + '</td>' +
            '<td>' + getPaymentBadge(o.payment) + '</td>' +
            '<td class="text-end pe-4">' + actionBtn + ' <a href="invoice.html?id=' + o.id + '" class="btn btn-sm btn-light"><i class="bi bi-printer"></i></a></td>' +
            '</tr>';
    });
    renderPagination();
}

function renderPagination() {
    var container = document.getElementById('paginationContainer');
    if (!container) return;
    var filtered = getFilteredOrders();
    var totalPages = Math.ceil(filtered.length / itemsPerPage);
    if (totalPages <= 1) { container.innerHTML = ''; return; }
    var html = '<button class="page-btn"' + (currentPage === 1 ? ' disabled' : '') + ' onclick="changePage(' + (currentPage - 1) + ')">\u2190 Previous</button>';
    for (var i = 1; i <= totalPages; i++) {
        html += '<button class="page-btn' + (i === currentPage ? ' active' : '') + '" onclick="changePage(' + i + ')">' + i + '</button>';
    }
    html += '<button class="page-btn"' + (currentPage === totalPages ? ' disabled' : '') + ' onclick="changePage(' + (currentPage + 1) + ')">Next \u2192</button>';
    container.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    renderOrders();
}

// Filter
document.querySelectorAll('.btn-group .dropdown-menu a.dropdown-item').forEach(function (item) {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        currentFilter = this.textContent.trim();
        currentPage = 1;
        renderOrders();
        var btn = this.closest('.btn-group').querySelector('.dropdown-toggle');
        if (btn) btn.textContent = currentFilter === 'All' ? 'Filter Status' : currentFilter;
    });
});

// Order Detail Modal
var orderDetailModal = document.getElementById('orderDetailModal');
if (orderDetailModal) {
    orderDetailModal.addEventListener('show.bs.modal', function (event) {
        var btn = event.relatedTarget;
        var orderId = parseInt(btn.getAttribute('data-order-id'));
        var order = ordersData.find(function (o) { return o.id === orderId; });
        if (!order) return;
        document.getElementById('detailOrderId').textContent = '#ORD-' + order.id;
        document.getElementById('detailWholesaler').textContent = order.wholesaler;
        document.getElementById('detailDate').textContent = order.date;
        document.getElementById('detailStatusBadge').innerHTML = getStatusBadge(order.status);
        document.getElementById('detailPayment').textContent = order.payment;
        document.getElementById('detailAmount').textContent = '\u09F3' + calcAmount(order.items).toFixed(2);
        var itemsBody = document.getElementById('detailItemsBody');
        itemsBody.innerHTML = '';
        var subtotal = 0;
        order.items.forEach(function (item) {
            var total = item.qty * item.price;
            subtotal += total;
            itemsBody.innerHTML += '<tr><td class="small">' + item.product + '</td><td class="small text-center">' + item.qty + '</td><td class="small text-end">\u09F3' + item.price.toFixed(2) + '</td><td class="small text-end">\u09F3' + total.toFixed(2) + '</td></tr>';
        });
        document.getElementById('detailSubtotal').textContent = '\u09F3' + subtotal.toFixed(2);
        // Timeline
        var timelineMap = { 'Pending': 'Order placed', 'Confirmed': 'Order confirmed', 'Packed': 'Packed for delivery', 'Out for Delivery': 'Out for delivery', 'Delivered': 'Delivered' };
        var statusOrder = ['Pending', 'Confirmed', 'Packed', 'Out for Delivery', 'Delivered'];
        var idx = statusOrder.indexOf(order.status);
        var timelineHtml = '';
        statusOrder.forEach(function (s, i) {
            var done = i <= idx;
            timelineHtml += '<li class="d-flex align-items-center mb-1"><i class="bi bi-' + (done ? 'check-circle-fill text-success' : 'circle text-muted') + ' me-2 small"></i><span class="small ' + (done ? '' : 'text-muted') + '">' + timelineMap[s] + '</span></li>';
        });
        document.getElementById('detailTimeline').innerHTML = timelineHtml;
        // Action buttons in footer
        var actionsFooter = document.getElementById('orderDetailActions');
        actionsFooter.innerHTML = '<button type="button" class="btn btn-sm btn-light" data-bs-dismiss="modal">Close</button>';
        if (order.status === 'Pending') {
            actionsFooter.innerHTML += '<button type="button" class="btn btn-sm btn-primary confirm-order-btn" data-order-id="' + order.id + '"><i class="bi bi-check-lg me-1"></i>Confirm Order</button>';
        } else if (order.status === 'Confirmed') {
            actionsFooter.innerHTML += '<button type="button" class="btn btn-sm btn-warning mark-packed-btn" data-order-id="' + order.id + '"><i class="bi bi-box-seam me-1"></i>Mark Packed</button>';
        } else if (order.status === 'Out for Delivery') {
            actionsFooter.innerHTML += '<button type="button" class="btn btn-sm btn-success mark-delivered-btn" data-order-id="' + order.id + '"><i class="bi bi-check-all me-1"></i>Mark Delivered</button>';
        }
    });
}

// Delegated clicks for order action buttons in modal footer
document.addEventListener('click', function (e) {
    var confirmBtn = e.target.closest('.confirm-order-btn');
    if (confirmBtn) {
        var id = parseInt(confirmBtn.getAttribute('data-order-id'));
        var order = ordersData.find(function (o) { return o.id === id; });
        if (order) { order.status = 'Confirmed'; }
        renderOrders();
        var modal = bootstrap.Modal.getInstance(document.getElementById('orderDetailModal'));
        if (modal) modal.hide();
        showToast('Order #ORD-' + id + ' confirmed!');
        return;
    }
    var packBtn = e.target.closest('.mark-packed-btn');
    if (packBtn) {
        var id2 = parseInt(packBtn.getAttribute('data-order-id'));
        var order2 = ordersData.find(function (o) { return o.id === id2; });
        if (order2) { order2.status = 'Packed'; }
        renderOrders();
        var modal2 = bootstrap.Modal.getInstance(document.getElementById('orderDetailModal'));
        if (modal2) modal2.hide();
        showToast('Order #ORD-' + id2 + ' marked as packed!');
        return;
    }
    var deliverBtn = e.target.closest('.mark-delivered-btn');
    if (deliverBtn) {
        var id3 = parseInt(deliverBtn.getAttribute('data-order-id'));
        var order3 = ordersData.find(function (o) { return o.id === id3; });
        if (order3) { order3.status = 'Delivered'; order3.payment = 'Paid'; }
        renderOrders();
        var modal3 = bootstrap.Modal.getInstance(document.getElementById('orderDetailModal'));
        if (modal3) modal3.hide();
        showToast('Order #ORD-' + id3 + ' delivered!');
    }
});

// Assign Delivery Modal
var pendingAssignOrderId = null;

var assignDeliveryModal = document.getElementById('assignDeliveryModal');
if (assignDeliveryModal) {
    assignDeliveryModal.addEventListener('show.bs.modal', function (event) {
        var btn = event.relatedTarget;
        var orderId = btn.getAttribute('data-order-id');
        pendingAssignOrderId = parseInt(orderId);
        document.getElementById('assignOrderId').value = '#ORD-' + orderId;
        var order = ordersData.find(function (o) { return o.id === parseInt(orderId); });
        document.getElementById('assignDestination').value = order ? order.destination : '';
        var sel = document.getElementById('assignDeliveryMan');
        sel.innerHTML = '<option value="">Choose...</option>';
        deliveryMenData.forEach(function (dm) {
            sel.innerHTML += '<option value="' + dm.id + '">' + dm.name + ' (' + dm.vehicle + ')</option>';
        });
    });
}

document.getElementById('confirmAssignBtn')?.addEventListener('click', function () {
    var modalEl = document.getElementById('assignDeliveryModal');
    var dmId = parseInt(document.getElementById('assignDeliveryMan').value);
    var destination = document.getElementById('assignDestination').value.trim();
    if (!dmId) { showToast('Please select a delivery man', 'error'); return; }
    if (!destination) { showToast('Delivery address not found for this order', 'error'); return; }
    if (!pendingAssignOrderId) { showToast('Order ID not found', 'error'); return; }
    var order = ordersData.find(function (o) { return o.id === pendingAssignOrderId; });
    if (!order) { showToast('Order not found', 'error'); return; }
    var alreadyAssigned = ongoingDeliveryOrders.some(function (d) { return d.id === 'ORD-' + order.id; });
    if (alreadyAssigned) { showToast('This order is already assigned to a delivery man', 'error'); return; }
    order.status = 'Out for Delivery';
    order.deliveryManId = dmId;
    var amount = calcAmount(order.items);
    ongoingDeliveryOrders.push({
        id: 'ORD-' + order.id,
        deliveryManId: dmId,
        destination: destination,
        amount: amount,
        status: 'Out for Delivery',
        cashStatus: 'Pending Collection'
    });
    renderOrders();
    var modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();
    showToast('Delivery assigned to ' + getDeliveryManName(dmId) + '!');
});

// Render orders on page load
if (document.getElementById('ordersTableBody')) {
    renderOrders();
}

// ============ Products Management ============

// Options are now in options-data.js loaded before this file

var PLACEHOLDER_IMG = 'https://placehold.net/product-400x400.png';

var productsData = [
    { id: 1, name: 'Premium Miniket Rice (50kg)', category: 'Grains & Pulses', brand: 'Bashundhara', unit: 'KG', sku: 'RICE-001', basePrice: 2450, lowStock: 20, stock: 500, moq: 1, leadTime: '2-3 days', caseQty: 50, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>High-quality Miniket rice directly sourced from mills in Bangladesh. Ideal for restaurant and catering businesses.</p>', shortDesc: 'Premium quality, direct from mill', status: 'active', tags: 'rice,premium,miniket,bashundhara', tiers: [{ minQty: 1, maxQty: 4, price: 2450 }, { minQty: 5, maxQty: 19, price: 2400 }, { minQty: 20, maxQty: 9999, price: 2350 }] },
    { id: 2, name: 'Soybean Oil (5L)', category: 'Oil & Fats', brand: 'Fresh', unit: 'Liter', sku: 'OIL-002', basePrice: 850, lowStock: 30, stock: 1200, moq: 2, leadTime: '1-2 days', caseQty: 12, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Refined soybean oil in 5-liter containers. Perfect for bulk cooking and frying.</p>', shortDesc: 'Refined, bulk cooking oil', status: 'active', tags: 'oil,soybean,cooking,fresh', tiers: [{ minQty: 1, maxQty: 11, price: 850 }, { minQty: 12, maxQty: 9999, price: 830 }] },
    { id: 3, name: 'Masoor Dal (10kg)', category: 'Grains & Pulses', brand: 'ACI', unit: 'KG', sku: 'DAL-003', basePrice: 1100, lowStock: 20, stock: 800, moq: 1, leadTime: '2-3 days', caseQty: 25, images: [PLACEHOLDER_IMG], description: '<p>Premium red lentil (masoor dal) packed fresh. High protein content.</p>', shortDesc: 'Premium red lentil, fresh pack', status: 'active', tags: 'dal,lentil,masoor,aci', tiers: [{ minQty: 1, maxQty: 4, price: 1100 }, { minQty: 5, maxQty: 9999, price: 1050 }] },
    { id: 4, name: 'Iodized Salt (1kg)', category: 'Essentials', brand: 'Molla', unit: 'Pack', sku: 'SALT-004', basePrice: 35, lowStock: 100, stock: 5000, moq: 10, leadTime: 'Same day', caseQty: 100, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Pure iodized salt in 1kg packs. Essential daily cooking ingredient.</p>', shortDesc: 'Pure iodized, daily essential', status: 'active', tags: 'salt,iodized,essentials,molla', tiers: [{ minQty: 1, maxQty: 9999, price: 35 }] },
    { id: 5, name: 'Basmati Rice Premium (25kg)', category: 'Grains & Pulses', brand: 'Bashundhara', unit: 'KG', sku: 'RICE-005', basePrice: 3200, lowStock: 15, stock: 450, moq: 1, leadTime: '3-5 days', caseQty: 50, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Premium aromatic basmati rice. Long-grained and perfectly aged.</p>', shortDesc: 'Aromatic basmati, long-grained', status: 'active', tags: 'rice,basmati,premium,bashundhara', tiers: [{ minQty: 1, maxQty: 4, price: 3200 }, { minQty: 5, maxQty: 9999, price: 3100 }] },
    { id: 6, name: 'Mustard Oil (2L)', category: 'Oil & Fats', brand: 'Fresh', unit: 'Liter', sku: 'OIL-006', basePrice: 420, lowStock: 25, stock: 320, moq: 3, leadTime: '1-2 days', caseQty: 12, images: [PLACEHOLDER_IMG], description: '<p>Pure mustard oil extracted from premium seeds. Traditional cooking oil.</p>', shortDesc: 'Pure mustard, traditional taste', status: 'active', tags: 'oil,mustard,cooking,fresh', tiers: [{ minQty: 1, maxQty: 9999, price: 420 }] },
    { id: 7, name: 'Chickpea Dal (10kg)', category: 'Grains & Pulses', brand: 'ACI', unit: 'KG', sku: 'DAL-007', basePrice: 1350, lowStock: 20, stock: 650, moq: 1, leadTime: '2-3 days', caseQty: 25, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Premium chola (chickpea) dal. Rich in protein and fiber.</p>', shortDesc: 'Premium chickpea, protein-rich', status: 'active', tags: 'dal,chickpea,chola,aci', tiers: [{ minQty: 1, maxQty: 4, price: 1350 }, { minQty: 5, maxQty: 9999, price: 1300 }] },
    { id: 8, name: 'Turmeric Powder (500g)', category: 'Spices', brand: 'Radhuni', unit: 'Pack', sku: 'SPICE-008', basePrice: 220, lowStock: 30, stock: 420, moq: 5, leadTime: '2-3 days', caseQty: 50, images: [PLACEHOLDER_IMG], description: '<p>Pure ground turmeric powder. No artificial colors or fillers.</p>', shortDesc: 'Pure ground, no fillers', status: 'active', tags: 'spice,turmeric,powder,radhuni', tiers: [{ minQty: 1, maxQty: 9999, price: 220 }] },
    { id: 9, name: 'Coconut Oil (1L)', category: 'Oil & Fats', brand: 'Fresh', unit: 'Liter', sku: 'OIL-009', basePrice: 650, lowStock: 20, stock: 890, moq: 2, leadTime: '1-2 days', caseQty: 12, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Pure coconut oil, cold-pressed and unrefined. Great for cooking and hair care.</p>', shortDesc: 'Cold-pressed, unrefined', status: 'active', tags: 'oil,coconut,coldpressed,fresh', tiers: [{ minQty: 1, maxQty: 9999, price: 650 }] },
    { id: 10, name: 'Chili Powder (500g)', category: 'Spices', brand: 'Radhuni', unit: 'Pack', sku: 'SPICE-010', basePrice: 240, lowStock: 30, stock: 510, moq: 5, leadTime: '2-3 days', caseQty: 50, images: [PLACEHOLDER_IMG, PLACEHOLDER_IMG], description: '<p>Premium ground chili powder. Medium heat, rich color.</p>', shortDesc: 'Medium heat, rich color', status: 'active', tags: 'spice,chili,powder,radhuni', tiers: [{ minQty: 1, maxQty: 9999, price: 240 }] },
    { id: 11, name: 'Premium Sugar (50kg)', category: 'Essentials', brand: 'Fresh', unit: 'KG', sku: 'SUGAR-011', basePrice: 2200, lowStock: 10, stock: 300, moq: 1, leadTime: '2-3 days', caseQty: 50, images: [PLACEHOLDER_IMG], description: '<p>Fine white sugar in 50kg sack. Ideal for commercial kitchens.</p>', shortDesc: 'Fine white, commercial sack', status: 'active', tags: 'sugar,fine,white,essentials,fresh', tiers: [{ minQty: 1, maxQty: 4, price: 2200 }, { minQty: 5, maxQty: 9999, price: 2100 }] },
    { id: 12, name: 'Coriander Powder (500g)', category: 'Spices', brand: 'Radhuni', unit: 'Pack', sku: 'SPICE-012', basePrice: 180, lowStock: 30, stock: 380, moq: 5, leadTime: '2-3 days', caseQty: 50, images: [PLACEHOLDER_IMG], description: '<p>Ground coriander powder from premium seeds. Essential spice for curries.</p>', shortDesc: 'Ground coriander, curry essential', status: 'active', tags: 'spice,coriander,powder,radhuni', tiers: [{ minQty: 1, maxQty: 9999, price: 180 }] }
];

function getProductStatus(stock, lowThreshold) {
    if (stock > lowThreshold) return { label: 'In Stock', class: 'bg-success-subtle text-success' };
    if (stock > 0) return { label: 'Low Stock', class: 'bg-warning-subtle text-warning' };
    return { label: 'Out of Stock', class: 'bg-danger-subtle text-danger' };
}

function getWholesalePrice(product) {
    return product.basePrice;
}

function generateSKU() {
    var prefix = 'PRD';
    var maxNum = 0;
    productsData.forEach(function (p) {
        var m = p.sku && p.sku.match(/(\d+)$/);
        if (m) maxNum = Math.max(maxNum, parseInt(m[1]));
    });
    return prefix + '-' + String(maxNum + 1).padStart(3, '0');
}

var prodFilter = 'All';
var prodPage = 1;
var prodPerPage = 5;
var selectedProductIds = [];

function getFilteredProducts() {
    if (prodFilter === 'All') return productsData;
    return productsData.filter(function (p) { return p.category === prodFilter; });
}

function renderProducts() {
    var tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    var filtered = getFilteredProducts();
    var start = (prodPage - 1) * prodPerPage;
    var pageItems = filtered.slice(start, start + prodPerPage);
    tbody.innerHTML = '';
    if (pageItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No products found.</td></tr>';
        return;
    }
    pageItems.forEach(function (p) {
        var status = getProductStatus(p.stock, p.lowStock || 50);
        var price = getWholesalePrice(p);
        var priceDisplay = '<span class="price-cell">\u09F3' + price.toLocaleString() + '</span><span class="text-muted" style="font-size:.75rem">/unit</span>';
        var checked = selectedProductIds.indexOf(p.id) !== -1 ? ' checked' : '';
        var imgUrl = (p.images && p.images.length > 0) ? p.images[0] : PLACEHOLDER_IMG;
        var desc = p.shortDesc || '';
        var maxStock = Math.max(p.stock, p.lowStock || 50) * 2;
        var barPct = Math.min(100, Math.round((p.stock / maxStock) * 100));
        var barColor = p.stock > (p.lowStock || 50) ? '#198754' : (p.stock > 0 ? '#ffc107' : '#dc3545');
        var tierCount = p.tiers ? p.tiers.length : 0;
        tbody.innerHTML +=
            '<tr>' +
            '<td class="ps-3" style="width:40px"><input type="checkbox" class="product-checkbox product-select" data-product-id="' + p.id + '"' + checked + ' /></td>' +
            '<td class="ps-4"><div class="d-flex align-items-center gap-3">' +
            '<img src="' + imgUrl + '" class="product-table-img" alt="' + p.name + '" />' +
            '<div><div class="product-table-name">' + p.name + '</div>' +
            (desc ? '<div class="product-table-desc">' + desc + '</div>' : '') +
            '</div></div></td>' +
            '<td><span class="badge bg-light text-dark border">' + p.category + '</span></td>' +
            '<td>' + priceDisplay + (tierCount > 0 ? '<br><span class="tier-badge">' + tierCount + ' tiers</span>' : '') + '</td>' +
            '<td>' +
            '<div class="d-flex align-items-center gap-1">' +
            '<span class="fw-semibold" style="font-size:.9rem">' + p.stock + '</span>' +
            '<button class="inv-table-action receive inv-receive-btn" data-product-id="' + p.id + '" title="Receive Stock"><i class="bi bi-plus" style="font-size:14px;font-weight:700"></i></button>' +
            '<button class="inv-table-action inv-adjust-btn" data-product-id="' + p.id + '" title="Adjust Stock"><i class="bi bi-pencil" style="font-size:11px"></i></button>' +
            '<button class="inv-table-action history inv-history-btn" data-product-id="' + p.id + '" title="Stock History"><i class="bi bi-clock-history" style="font-size:13px"></i></button>' +
            '</div>' +
            '<div class="stock-bar"><div class="stock-bar-fill" style="width:' + barPct + '%;background:' + barColor + '"></div></div></td>' +
            '<td><span class="badge ' + status.class + ' status-badge">' + status.label + '</span></td>' +
            '<td class="text-end pe-4" style="white-space:nowrap">' +
            '<button class="action-btn view-prod-btn me-1" data-product-id="' + p.id + '" title="Quick View"><i class="bi bi-eye"></i></button>' +
            '<button class="action-btn edit-prod-btn me-1" data-product-id="' + p.id + '" title="Edit"><i class="bi bi-pencil"></i></button>' +
            '<button class="action-btn danger delete-prod-btn" data-product-id="' + p.id + '" title="Delete"><i class="bi bi-trash"></i></button>' +
            '</td></tr>';
    });
    renderProductPagination();
    updateSelectAllCheckbox();
    renderInventoryStats();
}

function renderProductPagination() {
    var container = document.getElementById('productPagination');
    if (!container) return;
    var filtered = getFilteredProducts();
    var totalPages = Math.ceil(filtered.length / prodPerPage);
    if (totalPages <= 1) { container.innerHTML = ''; return; }
    var html = '<button class="page-btn"' + (prodPage === 1 ? ' disabled' : '') + ' onclick="changeProdPage(' + (prodPage - 1) + ')">\u2190 Previous</button>';
    for (var i = 1; i <= totalPages; i++) {
        html += '<button class="page-btn' + (i === prodPage ? ' active' : '') + '" onclick="changeProdPage(' + i + ')">' + i + '</button>';
    }
    html += '<button class="page-btn"' + (prodPage === totalPages ? ' disabled' : '') + ' onclick="changeProdPage(' + (prodPage + 1) + ')">Next \u2192</button>';
    container.innerHTML = html;
}

function changeProdPage(page) {
    prodPage = page;
    renderProducts();
}

// Edit Product Modal
function populateSelect(id, options, selected) {
    var sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = '<option value="">Select...</option>';
    options.forEach(function (o) {
        sel.innerHTML += '<option' + (o === selected ? ' selected' : '') + '>' + o + '</option>';
    });
}

var editingProductId = null;

function openEditModal(id) {
    var product = productsData.find(function (p) { return p.id === id; });
    if (!product) return;
    editingProductId = id;
    document.getElementById('editProdId').value = id;
    document.getElementById('editProdName').value = product.name;
    populateSelect('editProdCategory', getOptionNames('categories'), product.category);
    populateSelect('editProdBrand', getOptionNames('brands'), product.brand);
    populateSelect('editProdUnit', getOptionNames('units'), product.unit);
    document.getElementById('editProdSku').value = product.sku;
    document.getElementById('editProdStock').value = product.stock;
    document.getElementById('editProdUnitPrice').value = product.basePrice;
    document.getElementById('editProdMoq').value = product.moq || 1;
    document.getElementById('editProdLeadTime').value = product.leadTime || '';
    document.getElementById('editProdCaseQty').value = product.caseQty || 1;
    if (document.getElementById('editProdShortDesc')) document.getElementById('editProdShortDesc').value = product.shortDesc || '';
    if (document.getElementById('editProdDescription')) document.getElementById('editProdDescription').value = product.description || '';
    document.getElementById('editProdStatus').value = product.status || 'active';
    document.getElementById('editProdTags').value = product.tags || '';
    // Tiers
    var tierBody = document.getElementById('editProdTierBody');
    tierBody.innerHTML = '';
    if (product.tiers) {
        product.tiers.forEach(function (t) {
            addEditTierRow(t.minQty, t.maxQty, t.price);
        });
    }
    var modal = new bootstrap.Modal(document.getElementById('editProductModal'));
    modal.show();
}

// ---- Product Detail Modal ----
function openDetailModal(id) {
    var p = productsData.find(function (pr) { return pr.id === id; });
    if (!p) return;
    document.getElementById('detailName').textContent = p.name;
    document.getElementById('detailCategory').textContent = p.category;
    document.getElementById('detailBrand').textContent = p.brand || '-';
    document.getElementById('detailPrice').textContent = '\u09F3' + (p.basePrice || 0).toLocaleString() + '/unit';
    document.getElementById('detailTierCount').textContent = (p.tiers ? p.tiers.length : 0) + ' tier(s)';
    document.getElementById('detailMoq').textContent = p.moq || 1;
    document.getElementById('detailLeadTime').textContent = p.leadTime || '-';
    document.getElementById('detailCaseQty').textContent = p.caseQty || 1;
    document.getElementById('detailSku').textContent = p.sku;
    document.getElementById('detailStock').textContent = p.stock;
    var st = getProductStatus(p.stock, p.lowStock || 50);
    document.getElementById('detailStatus').innerHTML = '<span class="badge ' + st.class + ' status-badge">' + st.label + '</span>';
    document.getElementById('detailDescription').innerHTML = p.description || 'No description';
    // Tiers
    var tiersHtml = '';
    if (p.tiers && p.tiers.length > 0) {
        p.tiers.forEach(function (t) {
            tiersHtml += '<div class="d-flex justify-content-between border-bottom py-1"><span>\u09F3' + t.price.toFixed(2) + ' / unit</span><span class="text-muted">' + t.minQty + '–' + t.maxQty + ' qty</span></div>';
        });
    } else {
        tiersHtml = '<span class="text-muted">No volume pricing</span>';
    }
    document.getElementById('detailTiers').innerHTML = tiersHtml;
    // Images
    var thumbs = document.getElementById('detailThumbnails');
    var mainImg = document.getElementById('detailMainImage');
    var imgs = (p.images && p.images.length > 0) ? p.images : [PLACEHOLDER_IMG];
    thumbs.innerHTML = '';
    imgs.forEach(function (src, i) {
        var thumb = document.createElement('div');
        thumb.className = 'detail-thumb-item' + (i === 0 ? ' active' : '');
        thumb.innerHTML = '<img src="' + src + '" alt="Thumb ' + (i + 1) + '" />';
        thumb.addEventListener('click', function () {
            mainImg.src = src;
            thumbs.querySelectorAll('.detail-thumb-item').forEach(function (t) { t.classList.remove('active'); });
            thumb.classList.add('active');
        });
        thumbs.appendChild(thumb);
    });
    mainImg.src = imgs[0];
    var modal = new bootstrap.Modal(document.getElementById('productDetailModal'));
    modal.show();
}

function addEditTierRow(minQty, maxQty, price) {
    var body = document.getElementById('editProdTierBody');
    if (!body) return;
    body.innerHTML += '<tr><td><input type="number" class="form-control form-control-sm tier-min" value="' + (minQty || '') + '" /></td><td><input type="number" class="form-control form-control-sm tier-max" value="' + (maxQty || '') + '" /></td><td><input type="number" class="form-control form-control-sm tier-price" value="' + (price || '') + '" /></td><td><button type="button" class="btn btn-sm btn-danger remove-tier-btn"><i class="bi bi-trash"></i></button></td></tr>';
}

document.getElementById('editProdAddTierBtn')?.addEventListener('click', function () {
    addEditTierRow('', '', '');
});

// Update product
document.getElementById('updateProductBtn')?.addEventListener('click', function () {
    var id = editingProductId;
    var product = productsData.find(function (p) { return p.id === id; });
    if (!product) return;
    product.name = document.getElementById('editProdName').value;
    product.category = document.getElementById('editProdCategory').value;
    product.brand = document.getElementById('editProdBrand').value;
    product.unit = document.getElementById('editProdUnit').value;
    product.sku = document.getElementById('editProdSku').value;
    product.basePrice = parseFloat(document.getElementById('editProdUnitPrice').value) || 0;
    product.stock = parseInt(document.getElementById('editProdStock').value) || 0;
    product.moq = parseInt(document.getElementById('editProdMoq').value) || 1;
    product.leadTime = document.getElementById('editProdLeadTime').value;
    product.caseQty = parseInt(document.getElementById('editProdCaseQty').value) || 1;
    product.shortDesc = (document.getElementById('editProdShortDesc') || {}).value || '';
    product.description = (document.getElementById('editProdDescription') || {}).value || '';
    product.status = document.getElementById('editProdStatus').value;
    product.tags = document.getElementById('editProdTags').value.trim();
    // Read tiers
    var tiers = [];
    document.querySelectorAll('#editProdTierBody tr').forEach(function (tr) {
        var min = parseInt(tr.querySelector('.tier-min').value);
        var max = parseInt(tr.querySelector('.tier-max').value);
        var price = parseFloat(tr.querySelector('.tier-price').value);
        if (!isNaN(min) && !isNaN(max) && !isNaN(price)) tiers.push({ minQty: min, maxQty: max, price: price });
    });
    product.tiers = tiers;
    var modal = bootstrap.Modal.getInstance(document.getElementById('editProductModal'));
    if (modal) modal.hide();
    renderProducts();
    showToast('Product #' + id + ' updated successfully!');
});

// Delete Product
var deletingProductId = null;

document.getElementById('productsTableBody')?.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('.view-prod-btn');
    if (viewBtn) {
        var id = parseInt(viewBtn.getAttribute('data-product-id'));
        openDetailModal(id);
        return;
    }
    var editBtn = e.target.closest('.edit-prod-btn');
    if (editBtn) {
        var id = parseInt(editBtn.getAttribute('data-product-id'));
        openEditModal(id);
        return;
    }
    var deleteBtn = e.target.closest('.delete-prod-btn');
    if (deleteBtn) {
        var id2 = parseInt(deleteBtn.getAttribute('data-product-id'));
        var product = productsData.find(function (p) { return p.id === id2; });
        if (product) {
            deletingProductId = id2;
            document.getElementById('deleteProductName').textContent = 'Delete "' + product.name + '"? This action cannot be undone.';
            document.getElementById('confirmDeleteProductBtn').removeAttribute('data-bulk');
            var modal = new bootstrap.Modal(document.getElementById('deleteProductModal'));
            modal.show();
        }
        return;
    }
    var adjustBtn = e.target.closest('.inv-adjust-btn');
    if (adjustBtn) {
        var id = parseInt(adjustBtn.getAttribute('data-product-id'));
        var product = productsData.find(function (p) { return p.id === id; });
        if (product) {
            document.getElementById('adjustProductId').value = id;
            document.getElementById('adjustProductName').value = product.name + ' (' + product.sku + ')';
            document.getElementById('adjustCurrentStock').value = product.stock;
            document.getElementById('adjustNewStock').value = product.stock;
            document.getElementById('adjustReason').value = '';
            document.getElementById('adjustNewStock').classList.remove('is-invalid');
            var modal = new bootstrap.Modal(document.getElementById('invAdjustModal'));
            modal.show();
        }
        return;
    }
    var historyBtn = e.target.closest('.inv-history-btn');
    if (historyBtn) {
        var id = parseInt(historyBtn.getAttribute('data-product-id'));
        showStockHistory(id);
    }
});

document.getElementById('confirmDeleteProductBtn')?.addEventListener('click', function () {
    var isBulk = this.getAttribute('data-bulk') === 'true';
    if (isBulk) {
        productsData = productsData.filter(function (p) { return selectedProductIds.indexOf(p.id) === -1; });
        selectedProductIds = [];
        document.getElementById('selectAllProducts').checked = false;
        updateBulkToolbar();
        this.removeAttribute('data-bulk');
    } else {
        var id = deletingProductId;
        productsData = productsData.filter(function (p) { return p.id !== id; });
    }
    if (prodPage > Math.ceil(getFilteredProducts().length / prodPerPage)) prodPage = Math.max(1, Math.ceil(getFilteredProducts().length / prodPerPage));
    renderProducts();
    var modal = bootstrap.Modal.getInstance(document.getElementById('deleteProductModal'));
    if (modal) modal.hide();
    showToast('Product(s) deleted successfully!');
});

// ============ Add Product Editor Panel ============

var quillEditor = null;

function initQuill() {
    var el = document.getElementById('descriptionEditor');
    if (!el || quillEditor) return;
    quillEditor = new Quill(el, {
        theme: 'snow',
        placeholder: 'Write a detailed product description...',
        modules: {
            toolbar: [
                [{ header: [1, 2, 3, false] }],
                ['bold', 'italic', 'underline', 'strike'],
                [{ list: 'ordered' }, { list: 'bullet' }],
                [{ align: [] }],
                ['link', 'clean'],
                [{ color: [] }, { background: [] }]
            ]
        }
    });
}

function populateSelectFromOptions(selectId, optionKey, emptyLabel) {
    var sel = document.getElementById(selectId);
    if (!sel) return;
    sel.innerHTML = '<option value="">' + (emptyLabel || 'Select') + '</option>';
    getOptionNames(optionKey).forEach(function (n) {
        sel.innerHTML += '<option>' + n + '</option>';
    });
}

function populateAddProductSelects() {
    populateSelectFromOptions('addProdCategory', 'categories');
    populateSelectFromOptions('addProdBrand', 'brands');
    populateSelectFromOptions('addProdUnit', 'units');
    populateSelectFromOptions('bulkCategory', 'categories', '&mdash; No Change &mdash;');
    populateSelectFromOptions('bulkBrand', 'brands', '&mdash; No Change &mdash;');
    populateSelectFromOptions('bulkUnit', 'units', '&mdash; No Change &mdash;');
}

function showProductEditor() {
    var panel = document.getElementById('productEditorPanel');
    var listView = document.querySelector('.card.mb-4');
    var pagination = document.getElementById('productPagination');
    var bulkToolbar = document.getElementById('bulkToolbar');
    var statsRow = document.getElementById('invStatsRow');
    var headerTitle = document.querySelector('main .border-bottom h1');
    if (panel) panel.style.display = '';
    if (listView) listView.style.display = 'none';
    if (pagination) pagination.style.display = 'none';
    if (bulkToolbar) bulkToolbar.classList.remove('show');
    if (statsRow) statsRow.style.display = 'none';
    if (headerTitle) headerTitle.textContent = 'Add Product';
    populateAddProductSelects();
    document.getElementById('addProdSku').value = generateSKU();
    initQuill();
}

function hideProductEditor() {
    var panel = document.getElementById('productEditorPanel');
    var listView = document.querySelector('.card.mb-4');
    var pagination = document.getElementById('productPagination');
    var statsRow = document.getElementById('invStatsRow');
    var headerTitle = document.querySelector('main .border-bottom h1');
    if (panel) panel.style.display = 'none';
    if (listView) listView.style.display = '';
    if (pagination) pagination.style.display = '';
    if (statsRow) statsRow.style.display = '';
    if (headerTitle) headerTitle.textContent = 'Product Inventory';
}

function resetProductForm() {
    var ids = ['addProdName', 'addProdCategory', 'addProdBrand', 'addProdTags', 'addProdStock', 'addProdLowStock', 'addProdUnit', 'addProdUnitPrice', 'addProdMoq', 'addProdCaseQty'];
    ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
            el.classList.remove('is-invalid');
            if (el.tagName === 'SELECT') el.value = '';
            else if (el.type === 'number') el.value = id === 'addProdMoq' || id === 'addProdCaseQty' ? '1' : '';
            else el.value = '';
        }
    });
    document.getElementById('addProdLeadTime').value = '2-3 days';
    document.getElementById('addProdLeadTime').classList.remove('is-invalid');
    document.getElementById('editorStatus').value = 'active';
    if (quillEditor) quillEditor.setText('');
    document.getElementById('addProdTierBody').innerHTML = '<tr><td><input type="number" class="form-control form-control-sm tier-min" value="1" /></td><td><input type="number" class="form-control form-control-sm tier-max" value="50" /></td><td><input type="number" class="form-control form-control-sm tier-price" value="0" step="0.01" /></td><td class="text-center"><button type="button" class="btn btn-sm btn-outline-danger remove-tier-btn"><i class="bi bi-trash"></i></button></td></tr>';
    document.getElementById('addProdGalleryGrid').innerHTML = '';
    window._galleryImages = [];
    document.getElementById('addProdMainImagePreview').classList.add('d-none');
    document.getElementById('addProdMainImageImg').src = '';
    window._mainImageSrc = '';
}

// ---- Gallery Upload ----
window._galleryImages = [];
window._mainImageSrc = '';

function renderGalleryGrid() {
    var grid = document.getElementById('addProdGalleryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    (window._galleryImages || []).forEach(function (src, i) {
        grid.innerHTML +=
            '<div class="gallery-item">' +
            '<img src="' + src + '" alt="Image ' + (i + 1) + '" />' +
            '<button type="button" class="gallery-remove" data-index="' + i + '"><i class="bi bi-x"></i></button>' +
            '</div>';
    });
}

document.getElementById('addProdGalleryZone')?.addEventListener('click', function () {
    document.getElementById('addProdGalleryInput').click();
});

document.getElementById('addProdGalleryInput')?.addEventListener('change', function () {
    var files = Array.from(this.files);
    var remaining = 5 - (window._galleryImages || []).length;
    files.slice(0, remaining).forEach(function (file) {
        var reader = new FileReader();
        reader.onload = function (e) {
            window._galleryImages.push(e.target.result);
            renderGalleryGrid();
        };
        reader.readAsDataURL(file);
    });
    this.value = '';
});

document.getElementById('addProdGalleryGrid')?.addEventListener('click', function (e) {
    var btn = e.target.closest('.gallery-remove');
    if (!btn) return;
    var idx = parseInt(btn.getAttribute('data-index'));
    window._galleryImages.splice(idx, 1);
    renderGalleryGrid();
});

// ---- Main Image Upload ----
document.getElementById('addProdMainImageZone')?.addEventListener('click', function () {
    document.getElementById('addProdMainImageInput').click();
});

document.getElementById('addProdMainImageInput')?.addEventListener('change', function () {
    var file = this.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
        window._mainImageSrc = e.target.result;
        document.getElementById('addProdMainImageImg').src = e.target.result;
        document.getElementById('addProdMainImagePreview').classList.remove('d-none');
    };
    reader.readAsDataURL(file);
    this.value = '';
});

document.getElementById('addProdMainImageRemove')?.addEventListener('click', function () {
    window._mainImageSrc = '';
    document.getElementById('addProdMainImageImg').src = '';
    document.getElementById('addProdMainImagePreview').classList.add('d-none');
});

// Add Tier
document.getElementById('addProdAddTierBtn')?.addEventListener('click', function () {
    var body = document.getElementById('addProdTierBody');
    body.innerHTML += '<tr><td><input type="number" class="form-control form-control-sm tier-min" value="" /></td><td><input type="number" class="form-control form-control-sm tier-max" value="" /></td><td><input type="number" class="form-control form-control-sm tier-price" value="" /></td><td><button type="button" class="btn btn-sm btn-danger remove-tier-btn"><i class="bi bi-trash"></i></button></td></tr>';
});

// Remove tier delegation
document.addEventListener('click', function (e) {
    if (e.target.closest('.remove-tier-btn')) {
        var tr = e.target.closest('tr');
        if (tr && tr.parentElement && tr.parentElement.querySelectorAll('tr').length > 1) {
            tr.remove();
        } else {
            showToast('At least one tier is required.', 'error');
        }
    }
});

document.getElementById('addProductBtn')?.addEventListener('click', function () {
    resetProductForm();
    showProductEditor();
});

document.getElementById('cancelEditorBtn')?.addEventListener('click', function () {
    hideProductEditor();
});

// Save Product (from editor panel)
function validateField(id, label) {
    var el = document.getElementById(id);
    if (!el) return true;
    var val = el.value ? el.value.toString().trim() : '';
    if (!val) {
        el.classList.add('is-invalid');
        if (!document.querySelector('.toast:last-child')) showToast(label + ' is required.', 'error');
        if (!document.querySelector(':focus')) el.focus();
        return false;
    }
    el.classList.remove('is-invalid');
    return true;
}

document.getElementById('saveProductBtn')?.addEventListener('click', function () {
    // Clear previous invalid states
    document.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
    var valid = true;
    if (!validateField('addProdName', 'Product Name')) valid = false;
    if (!validateField('addProdCategory', 'Category')) valid = false;
    if (!validateField('addProdUnitPrice', 'Unit Price')) valid = false;
    var tiers = [];
    document.querySelectorAll('#addProdTierBody tr').forEach(function (tr) {
        var min = parseInt(tr.querySelector('.tier-min').value);
        var max = parseInt(tr.querySelector('.tier-max').value);
        var price = parseFloat(tr.querySelector('.tier-price').value);
        if (!isNaN(min) && !isNaN(max) && !isNaN(price)) tiers.push({ minQty: min, maxQty: max, price: price });
    });
    if (tiers.length === 0) {
        showToast('At least one volume pricing tier is required.', 'error');
        valid = false;
    }
    if (!valid) return;
    var name = document.getElementById('addProdName').value.trim();
    var category = document.getElementById('addProdCategory').value;
    var brand = document.getElementById('addProdBrand').value;
    var unit = document.getElementById('addProdUnit').value;
    var sku = document.getElementById('addProdSku').value.trim() || generateSKU();
    var basePrice = parseFloat(document.getElementById('addProdUnitPrice').value) || 0;
    var stock = parseInt(document.getElementById('addProdStock').value) || 0;
    var newId = productsData.length > 0 ? Math.max.apply(Math, productsData.map(function (p) { return p.id; })) + 1 : 1;
    var descriptionHtml = quillEditor ? quillEditor.root.innerHTML : '';
    var allImages = [];
    if (window._mainImageSrc) { allImages.push(window._mainImageSrc); }
    if (window._galleryImages && window._galleryImages.length > 0) {
        allImages = allImages.concat(window._galleryImages);
    }
    if (allImages.length === 0) { allImages = [PLACEHOLDER_IMG]; }
    var galleryImages = allImages;
    productsData.push({
        id: newId,
        name: name,
        category: category,
        brand: brand,
        unit: unit,
        sku: sku,
        basePrice: basePrice,
        lowStock: parseInt(document.getElementById('addProdLowStock').value) || 10,
        stock: stock,
        moq: parseInt(document.getElementById('addProdMoq').value) || 1,
        leadTime: document.getElementById('addProdLeadTime').value,
        caseQty: parseInt(document.getElementById('addProdCaseQty').value) || 1,
        images: galleryImages,
        description: descriptionHtml,
        shortDesc: (document.getElementById('addProdShortDesc') || {}).value || '',
        status: document.getElementById('editorStatus').value,
        tags: document.getElementById('addProdTags').value.trim(),
        tiers: tiers
    });
    resetProductForm();
    hideProductEditor();
    if (prodFilter !== 'All') { prodFilter = 'All'; }
    prodPage = Math.ceil(productsData.length / prodPerPage);
    renderProducts();
    showToast('Product "' + name + '" added successfully!');
});

// ---- Inline Option Modals ----
function handleAddOption(modalId, inputId, optionKey, selectId, label) {
    var input = document.getElementById(inputId);
    var name = input ? input.value.trim() : '';
    if (!name) { showToast('Please enter a ' + label + '.', 'error'); return; }
    addOption(optionKey, name);
    var sel = document.getElementById(selectId);
    if (sel) {
        sel.innerHTML = '<option value="">Select</option>';
        getOptionNames(optionKey).forEach(function (n) { sel.innerHTML += '<option>' + n + '</option>'; });
        sel.value = name;
    }
    var modalEl = document.getElementById(modalId);
    var modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();
    if (input) input.value = '';
    showToast(label + ' "' + name + '" added!');
}

document.getElementById('saveCategoryBtn')?.addEventListener('click', function () {
    handleAddOption('addCategoryModal', 'newOptionInput', 'categories', 'addProdCategory', 'Category');
});
document.getElementById('saveBrandBtn')?.addEventListener('click', function () {
    handleAddOption('addBrandModal', 'newBrandInput', 'brands', 'addProdBrand', 'Brand');
});
document.getElementById('saveUnitBtn')?.addEventListener('click', function () {
    handleAddOption('addUnitModal', 'newUnitInput', 'units', 'addProdUnit', 'Unit');
});

// Render on page load
if (document.getElementById('productsTableBody')) {
    renderProducts();
}
populateAddProductSelects();

// Category filter for products
(function () {
    var headerDiv = document.querySelector('.border-bottom .h2');
    if (headerDiv) {
        var btnGroup = headerDiv.parentElement;
        if (btnGroup) {
            var filterHtml = '<div class="btn-group ms-2">' +
                '<button class="btn btn-outline-secondary btn-sm dropdown-toggle" data-bs-toggle="dropdown">' +
                (prodFilter === 'All' ? 'All Categories' : prodFilter) +
                '</button><ul class="dropdown-menu">' +
                '<li><a class="dropdown-item" href="#">All</a></li>';
            getOptionNames('categories').forEach(function (c) {
                filterHtml += '<li><a class="dropdown-item" href="#">' + c + '</a></li>';
            });
            filterHtml += '</ul></div>';
            btnGroup.insertAdjacentHTML('beforeend', filterHtml);
            btnGroup.querySelectorAll('.dropdown-menu a.dropdown-item').forEach(function (item) {
                item.addEventListener('click', function (e) {
                    e.preventDefault();
                    prodFilter = this.textContent.trim();
                    prodPage = 1;
                    renderProducts();
                    var btn = this.closest('.btn-group').querySelector('.dropdown-toggle');
                    if (btn) btn.textContent = prodFilter === 'All' ? 'All Categories' : prodFilter;
                });
            });
        }
    }
})();

// ============ Bulk Selection ============

document.getElementById('selectAllProducts')?.addEventListener('change', function () {
    var checked = this.checked;
    selectedProductIds = [];
    document.querySelectorAll('.product-select').forEach(function (cb) {
        cb.checked = checked;
        if (checked) selectedProductIds.push(parseInt(cb.getAttribute('data-product-id')));
    });
    updateBulkToolbar();
});

document.getElementById('productsTableBody')?.addEventListener('change', function (e) {
    if (e.target.classList.contains('product-select')) {
        var id = parseInt(e.target.getAttribute('data-product-id'));
        if (e.target.checked) {
            if (selectedProductIds.indexOf(id) === -1) selectedProductIds.push(id);
        } else {
            selectedProductIds = selectedProductIds.filter(function (sid) { return sid !== id; });
            document.getElementById('selectAllProducts').checked = false;
        }
        updateBulkToolbar();
    }
});

function updateBulkToolbar() {
    var toolbar = document.getElementById('bulkToolbar');
    var count = document.getElementById('selectionCount');
    var editBtn = document.getElementById('bulkEditBtn');
    var deleteBtn = document.getElementById('bulkDeleteBtn');
    if (!toolbar) return;
    var numSelected = selectedProductIds.length;
    if (numSelected > 0) {
        toolbar.classList.add('show');
        count.textContent = numSelected + ' selected';
        editBtn.disabled = false;
        deleteBtn.disabled = false;
    } else {
        toolbar.classList.remove('show');
        editBtn.disabled = true;
        deleteBtn.disabled = true;
    }
}

function updateSelectAllCheckbox() {
    var selectAll = document.getElementById('selectAllProducts');
    if (!selectAll) return;
    var cbs = document.querySelectorAll('.product-select');
    var checkedCount = 0;
    cbs.forEach(function (cb) { if (cb.checked) checkedCount++; });
    selectAll.checked = cbs.length > 0 && checkedCount === cbs.length;
}

document.getElementById('bulkClearBtn')?.addEventListener('click', function () {
    selectedProductIds = [];
    document.querySelectorAll('.product-select').forEach(function (cb) { cb.checked = false; });
    document.getElementById('selectAllProducts').checked = false;
    updateBulkToolbar();
});

// Bulk Edit
document.getElementById('bulkEditBtn')?.addEventListener('click', function () {
    if (selectedProductIds.length === 0) return;
    document.getElementById('bulkEditCount').textContent = selectedProductIds.length;
    document.getElementById('bulkCategory').value = '';
    document.getElementById('bulkBrand').value = '';
    document.getElementById('bulkUnit').value = '';
    document.getElementById('bulkStatus').value = '';
    document.getElementById('bulkLeadTime').value = '';
    document.getElementById('bulkLowStock').value = '';
    document.getElementById('bulkMoq').value = '';
    document.getElementById('bulkCaseQty').value = '';
    document.getElementById('bulkPriceValue').value = '';
    document.getElementById('bulkStockValue').value = '';
    document.getElementById('bulkPriceNone').checked = true;
    document.getElementById('bulkStockNone').checked = true;
    document.getElementById('bulkPriceValue').disabled = true;
    document.getElementById('bulkStockValue').disabled = true;
    var modal = new bootstrap.Modal(document.getElementById('bulkEditModal'));
    modal.show();
});

document.getElementById('applyBulkEditBtn')?.addEventListener('click', function () {
    var category = document.getElementById('bulkCategory').value;
    var brand = document.getElementById('bulkBrand').value;
    var unit = document.getElementById('bulkUnit').value;
    var status = document.getElementById('bulkStatus').value;
    var leadTime = document.getElementById('bulkLeadTime').value;
    var lowStock = parseInt(document.getElementById('bulkLowStock').value);
    var moq = parseInt(document.getElementById('bulkMoq').value);
    var caseQty = parseInt(document.getElementById('bulkCaseQty').value);
    var priceType = document.querySelector('[name="bulkPriceType"]:checked').value;
    var priceVal = parseFloat(document.getElementById('bulkPriceValue').value);
    var stockType = document.querySelector('[name="bulkStockType"]:checked').value;
    var stockVal = parseInt(document.getElementById('bulkStockValue').value);
    var changed = 0;
    selectedProductIds.forEach(function (id) {
        var p = productsData.find(function (prod) { return prod.id === id; });
        if (!p) return;
        if (category) p.category = category;
        if (brand) p.brand = brand;
        if (unit) p.unit = unit;
        if (status) p.status = status;
        if (leadTime) p.leadTime = leadTime;
        if (!isNaN(lowStock)) p.lowStock = lowStock;
        if (!isNaN(moq)) p.moq = moq;
        if (!isNaN(caseQty)) p.caseQty = caseQty;
        if (priceType === 'set' && !isNaN(priceVal)) p.basePrice = priceVal;
        if (priceType === 'percent' && !isNaN(priceVal)) p.basePrice = Math.round(p.basePrice * (1 + priceVal / 100));
        if (stockType === 'set' && !isNaN(stockVal)) p.stock = stockVal;
        if (stockType === 'add' && !isNaN(stockVal)) p.stock += stockVal;
        changed++;
    });
    var modal = bootstrap.Modal.getInstance(document.getElementById('bulkEditModal'));
    if (modal) modal.hide();
    renderProducts();
    showToast(changed + ' product(s) updated successfully!');
});

// Bulk Delete
document.getElementById('bulkDeleteBtn')?.addEventListener('click', function () {
    if (selectedProductIds.length === 0) return;
    document.getElementById('deleteProductName').textContent = 'Delete ' + selectedProductIds.length + ' selected product(s)? This action cannot be undone.';
    document.getElementById('confirmDeleteProductBtn').setAttribute('data-bulk', 'true');
    var modal = new bootstrap.Modal(document.getElementById('deleteProductModal'));
    modal.show();
});

// Reset data-bulk on delete modal dismiss
document.getElementById('deleteProductModal')?.addEventListener('hidden.bs.modal', function () {
    document.getElementById('confirmDeleteProductBtn').removeAttribute('data-bulk');
});

// Bulk Edit radio toggles
document.querySelectorAll('[name="bulkPriceType"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
        document.getElementById('bulkPriceValue').disabled = this.value === 'none';
    });
});
document.querySelectorAll('[name="bulkStockType"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
        document.getElementById('bulkStockValue').disabled = this.value === 'none';
    });
});

window.updateProductForms = function () {
    var editCat = document.getElementById('editProdCategory');
    var editBrand = document.getElementById('editProdBrand');
    var editUnit = document.getElementById('editProdUnit');
    if (editCat) populateSelect('editProdCategory', getOptionNames('categories'), editCat.value);
    if (editBrand) populateSelect('editProdBrand', getOptionNames('brands'), editBrand.value);
    if (editUnit) populateSelect('editProdUnit', getOptionNames('units'), editUnit.value);
    populateAddProductSelects();
    renderProducts();
};

// ============ Inventory Management (integrated into Products) ============

var inventoryTransactions = [];
var nextInvTxnId = 1;

function addInventoryTransaction(productId, type, qtyChange, balanceAfter, date, notes) {
    inventoryTransactions.push({
        id: nextInvTxnId++,
        productId: productId,
        type: type,
        qtyChange: qtyChange,
        balanceAfter: balanceAfter,
        date: date,
        notes: notes || ''
    });
}

function showStockHistory(productId) {
    var p = productsData.find(function (pr) { return pr.id === productId; });
    if (!p) return;
    document.getElementById('historyProductName').textContent = p.name + ' (' + p.sku + ')';
    var body = document.getElementById('historyBody');
    body.innerHTML = '';
    var txns = inventoryTransactions.filter(function (t) { return t.productId === productId; });
    if (txns.length === 0) {
        body.innerHTML = '<tr><td colspan="5" class="text-center py-3 text-muted">No stock movements recorded yet.</td></tr>';
    } else {
        txns.forEach(function (t) {
            var qtyClass = t.qtyChange >= 0 ? 'text-success' : 'text-danger';
            var typeLabel = t.type === 'receive' ? '<span class="badge bg-success-subtle text-success">Receive</span>' :
                (t.type === 'adjust' ? '<span class="badge bg-warning-subtle text-warning">Adjust</span>' :
                    '<span class="badge bg-danger-subtle text-danger">Sale</span>');
            body.innerHTML += '<tr><td class="ps-3 small">' + t.date + '</td><td class="small">' + typeLabel + '</td><td class="text-center fw-bold ' + qtyClass + ' small">' + (t.qtyChange >= 0 ? '+' : '') + t.qtyChange + '</td><td class="text-center small">' + t.balanceAfter + '</td><td class="pe-3 small text-muted">' + (t.notes || '-') + '</td></tr>';
        });
    }
    var modal = new bootstrap.Modal(document.getElementById('invHistoryModal'));
    modal.show();
}

function renderInventoryStats() {
    var total = productsData.length;
    var totalStock = productsData.reduce(function (sum, p) { return sum + (p.stock || 0); }, 0);
    var low = productsData.filter(function (p) { return p.stock > 0 && p.stock <= (p.lowStock || 50); }).length;
    var out = productsData.filter(function (p) { return (p.stock || 0) <= 0; }).length;
    var el1 = document.getElementById('statTotalProducts');
    if (!el1) return;
    el1.textContent = total;
    document.getElementById('statTotalStock').textContent = totalStock;
    document.getElementById('statLowStock').textContent = low;
    document.getElementById('statOutOfStock').textContent = out;
}

// === Dummy Product Generator ===
var dummyAdjectives = ['Premium', 'Organic', 'Natural', 'Pure', 'Classic', 'Fine', 'Superior', 'Standard', 'Deluxe', 'Essential', 'Golden', 'Select', 'Royal', 'Quality', 'Fresh'];
var dummyNouns = ['Miniket Rice', 'Soybean Oil', 'Masoor Dal', 'Iodized Salt', 'Basmati Rice', 'Mustard Oil', 'Chickpea Dal', 'Turmeric Powder', 'Coconut Oil', 'Chili Powder', 'White Sugar', 'Coriander Powder', 'Wheat Flour', 'Milk Powder', 'Green Tea'];
var dummyBrands = ['Fresh', 'Bashundhara', 'ACI', 'Radhuni', 'Molla'];
var dummyCats = ['Grains & Pulses', 'Oil & Fats', 'Spices', 'Essentials', 'Beverages'];

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function addDummyProduct() {
    var name = randomFrom(dummyAdjectives) + ' ' + randomFrom(dummyNouns) + ' (' + randomInt(1, 50) + randomFrom(['KG', 'L', 'Pack', 'Box']) + ')';
    var price = randomInt(50, 5000);
    var stock = randomInt(0, 2000);
    var categories = getOptionNames('categories');
    var brands = getOptionNames('brands');
    var units = getOptionNames('units');
    var sku = generateSKU();
    var newId = productsData.length > 0 ? Math.max.apply(Math, productsData.map(function (p) { return p.id; })) + 1 : 1;
    productsData.push({
        id: newId,
        name: name,
        category: categories.length > 0 ? randomFrom(categories) : 'Essentials',
        brand: brands.length > 0 ? randomFrom(brands) : '',
        unit: units.length > 0 ? randomFrom(units) : 'KG',
        sku: sku,
        basePrice: price,
        lowStock: randomInt(5, 50),
        stock: stock,
        moq: randomInt(1, 10),
        leadTime: randomFrom(['Same day', '2-3 days', '3-5 days', '5-7 days']),
        caseQty: randomInt(1, 100),
        images: [PLACEHOLDER_IMG],
        description: '<p>' + name + ' — premium quality product for wholesale distribution.</p>',
        shortDesc: 'Dummy product for testing',
        status: 'active',
        tags: 'dummy,test,' + name.toLowerCase().replace(/\s+/g, ','),
        tiers: [{ minQty: 1, maxQty: 50, price: price }, { minQty: 51, maxQty: 9999, price: Math.round(price * 0.95) }]
    });
    addInventoryTransaction(newId, 'receive', stock, stock, new Date().toISOString().slice(0, 10), 'Dummy product initial stock');
    var wasEditorOpen = document.getElementById('productEditorPanel') && document.getElementById('productEditorPanel').style.display !== 'none';
    if (!wasEditorOpen) {
        if (prodFilter !== 'All') { prodFilter = 'All'; }
        var totalPages = Math.ceil(getFilteredProducts().length / prodPerPage);
        prodPage = totalPages;
    }
    renderProducts();
    showToast('Dummy product "' + name + '" added!');
}

document.getElementById('addDummyBtn')?.addEventListener('click', function () {
    if (document.getElementById('productEditorPanel') && document.getElementById('productEditorPanel').style.display !== 'none') {
        showToast('Please save or cancel the current product first.', 'error');
        return;
    }
    addDummyProduct();
});

document.getElementById('addBulkDummyBtn')?.addEventListener('click', function () {
    if (document.getElementById('productEditorPanel') && document.getElementById('productEditorPanel').style.display !== 'none') {
        showToast('Please save or cancel the current product first.', 'error');
        return;
    }
    for (var i = 0; i < 10; i++) { addDummyProduct(); }
    if (prodFilter !== 'All') { prodFilter = 'All'; }
    var totalPages = Math.ceil(getFilteredProducts().length / prodPerPage);
    prodPage = totalPages;
    renderProducts();
    showToast('10 dummy products added!');
});



document.getElementById('confirmAdjustBtn')?.addEventListener('click', function () {
    var productId = parseInt(document.getElementById('adjustProductId').value);
    var product = productsData.find(function (p) { return p.id === productId; });
    if (!product) return;
    var newStock = parseInt(document.getElementById('adjustNewStock').value);
    if (isNaN(newStock) || newStock < 0) {
        document.getElementById('adjustNewStock').classList.add('is-invalid');
        return;
    }
    document.getElementById('adjustNewStock').classList.remove('is-invalid');
    var reason = document.getElementById('adjustReason').value.trim() || 'Manual adjustment';
    var diff = newStock - (product.stock || 0);
    product.stock = newStock;
    addInventoryTransaction(productId, 'adjust', diff, newStock, new Date().toISOString().slice(0, 10), reason);
    renderProducts();
    var modal = bootstrap.Modal.getInstance(document.getElementById('invAdjustModal'));
    if (modal) modal.hide();
    showToast('Stock adjusted for "' + product.name + '" to ' + newStock);
});

// Keypress enter to submit
document.getElementById('adjustNewStock')?.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') document.getElementById('confirmAdjustBtn').click();
});

// ============ Pending Registration Management ============

var pendingWholesalers = [
    { id: 1, businessName: 'Super Store Inc.', contactPerson: 'Alice Cooper', phone: '+1 555 123 456', email: 'alice@superstore.com', address: '123 Main St, Dhaka', regDate: '2026-05-24', docs: 'Submitted', notes: 'Well-established retail chain' },
    { id: 2, businessName: 'Metro Wholesale Hub', contactPerson: 'Bob Rahman', phone: '+1 555 234 567', email: 'bob@metrowholesale.com', address: '456 Lake Rd, Chittagong', regDate: '2026-05-22', docs: 'Submitted', notes: 'Large warehouse facility' },
    { id: 3, businessName: 'FreshLink Traders', contactPerson: 'Carol Hasan', phone: '+1 555 345 678', email: 'carol@freshlink.com', address: '789 Green Ave, Khulna', regDate: '2026-05-20', docs: 'Pending', notes: 'New startup' },
    { id: 4, businessName: 'Prime Distributors', contactPerson: 'David Khan', phone: '+1 555 456 789', email: 'david@primedist.com', address: '321 Industrial Zone, Narayanganj', regDate: '2026-05-18', docs: 'Submitted', notes: 'Looking for bulk pricing' }
];

var pendingDeliveryMen = [
    { id: 1, businessName: 'Speed Delivery Co.', contactPerson: 'Eva Chowdhury', phone: '+1 555 567 890', email: 'eva@speeddelivery.com', address: '111 Fast Ln, Dhaka', regDate: '2026-05-23', docs: 'Submitted', notes: 'Has 10 delivery vans' },
    { id: 2, businessName: 'QuickShip Logistics', contactPerson: 'Frank Islam', phone: '+1 555 678 901', email: 'frank@quickship.com', address: '222 Cargo St, Chittagong', regDate: '2026-05-21', docs: 'Submitted', notes: 'Nationwide coverage' },
    { id: 3, businessName: 'Last Mile Express', contactPerson: 'Grace Das', phone: '+1 555 789 012', email: 'grace@lastmile.com', address: '333 Rider Ave, Dhaka', regDate: '2026-05-19', docs: 'Pending', notes: 'Motorcycle fleet' }
];

function renderPendingWholesalers() {
    var tbody = document.getElementById('pendingWSTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (pendingWholesalers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No pending wholesaler approvals.</td></tr>';
        return;
    }
    pendingWholesalers.forEach(function (w) {
        var docBadge = w.docs === 'Submitted' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning';
        tbody.innerHTML +=
            '<tr>' +
            '<td class="ps-4 fw-bold">' + w.businessName + '</td>' +
            '<td>' + w.contactPerson + '</td>' +
            '<td>' + w.phone + '</td>' +
            '<td class="small">' + w.regDate + '</td>' +
            '<td><span class="badge ' + docBadge + ' status-badge">' + w.docs + '</span></td>' +
            '<td class="text-end pe-4" style="white-space:nowrap">' +
            '<button class="action-btn pending-view-btn me-1" data-type="wholesaler" data-id="' + w.id + '" title="View Details"><i class="bi bi-eye"></i></button>' +
            '<button class="btn btn-sm btn-success pending-approve-btn me-1" data-type="wholesaler" data-id="' + w.id + '"><i class="bi bi-check-lg me-1"></i>Approve</button>' +
            '<button class="btn btn-sm btn-outline-danger pending-reject-btn" data-type="wholesaler" data-id="' + w.id + '"><i class="bi bi-x-lg me-1"></i>Reject</button>' +
            '</td></tr>';
    });
    renderPendingStats();
}

function renderPendingDeliveryMen() {
    var tbody = document.getElementById('pendingDMTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (pendingDeliveryMen.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No pending delivery man approvals.</td></tr>';
        return;
    }
    pendingDeliveryMen.forEach(function (d) {
        var docBadge = d.docs === 'Submitted' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning';
        tbody.innerHTML +=
            '<tr>' +
            '<td class="ps-4 fw-bold">' + d.businessName + '</td>' +
            '<td>' + d.contactPerson + '</td>' +
            '<td>' + d.phone + '</td>' +
            '<td class="small">' + d.regDate + '</td>' +
            '<td><span class="badge ' + docBadge + ' status-badge">' + d.docs + '</span></td>' +
            '<td class="text-end pe-4" style="white-space:nowrap">' +
            '<button class="action-btn pending-view-btn me-1" data-type="delivery" data-id="' + d.id + '" title="View Details"><i class="bi bi-eye"></i></button>' +
            '<button class="btn btn-sm btn-success pending-approve-btn me-1" data-type="delivery" data-id="' + d.id + '"><i class="bi bi-check-lg me-1"></i>Approve</button>' +
            '<button class="btn btn-sm btn-outline-danger pending-reject-btn" data-type="delivery" data-id="' + d.id + '"><i class="bi bi-x-lg me-1"></i>Reject</button>' +
            '</td></tr>';
    });
    renderPendingStats();
}

function renderPendingStats() {
    var wsCount = pendingWholesalers.length;
    var dmCount = pendingDeliveryMen.length;
    var el = document.getElementById('statPendingWS');
    if (!el) return;
    el.textContent = wsCount;
    document.getElementById('statPendingDM').textContent = dmCount;
    document.getElementById('statPendingTotal').textContent = wsCount + dmCount;
}

function openPendingDetail(type, id) {
    var arr = type === 'wholesaler' ? pendingWholesalers : pendingDeliveryMen;
    var item = arr.find(function (x) { return x.id === id; });
    if (!item) return;
    document.getElementById('pendingDetailTitle').textContent = type === 'wholesaler' ? 'Wholesaler' : 'Delivery Man';
    document.getElementById('pendingDetailBusiness').textContent = item.businessName;
    document.getElementById('pendingDetailContact').textContent = item.contactPerson;
    document.getElementById('pendingDetailPhone').textContent = item.phone;
    document.getElementById('pendingDetailEmail').textContent = item.email;
    document.getElementById('pendingDetailAddress').textContent = item.address;
    document.getElementById('pendingDetailRegDate').textContent = item.regDate;
    document.getElementById('pendingDetailDocs').textContent = item.docs;
    document.getElementById('pendingDetailNotes').textContent = item.notes || '-';
    var badgeClass = item.docs === 'Submitted' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning';
    document.getElementById('pendingDetailDocs').innerHTML = '<span class="badge ' + badgeClass + ' status-badge">' + item.docs + '</span>';
    document.getElementById('pendingDetailType').value = type;
    document.getElementById('pendingDetailId').value = id;
    var modal = new bootstrap.Modal(document.getElementById('pendingDetailModal'));
    modal.show();
}

var pendingActionTarget = null;
var pendingActionType = null;

function doPendingAction(action) {
    if (!pendingActionTarget || !pendingActionType) return;
    if (pendingActionType === 'wholesaler') {
        var item = pendingWholesalers.find(function (x) { return x.id === pendingActionTarget; });
        if (!item) return;
        pendingWholesalers.splice(pendingWholesalers.indexOf(item), 1);
        showToast('"' + item.businessName + '" ' + (action === 'approve' ? 'approved' : 'rejected') + '!');
    } else {
        var item = pendingDeliveryMen.find(function (x) { return x.id === pendingActionTarget; });
        if (!item) return;
        if (action === 'approve') {
            var newId = deliveryMenData.length > 0 ? Math.max.apply(Math, deliveryMenData.map(function (d) { return d.id; })) + 1 : 1;
            deliveryMenData.push({
                id: newId,
                name: item.contactPerson,
                businessName: item.businessName,
                contact: item.phone,
                email: item.email,
                address: item.address,
                vehicle: 'Van',
                status: 'Available',
                ordersCompleted: 0,
                rating: 5.0,
                joinedDate: new Date().toISOString().slice(0, 10),
                totalEarnings: 0
            });
            pendingDeliveryMen.splice(pendingDeliveryMen.indexOf(item), 1);
            showToast('"' + item.businessName + '" approved as delivery man!');
        } else {
            pendingDeliveryMen.splice(pendingDeliveryMen.indexOf(item), 1);
            showToast('"' + item.businessName + '" rejected.');
        }
    }
    pendingActionTarget = null;
    pendingActionType = null;
    renderPendingWholesalers();
    renderPendingDeliveryMen();
    if (typeof renderDeliveryMen === 'function') renderDeliveryMen();
    var modal = bootstrap.Modal.getInstance(document.getElementById('pendingConfirmModal'));
    if (modal) modal.hide();
}

// Delegated clicks for pending tables
document.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('.pending-view-btn');
    if (viewBtn) {
        var type = viewBtn.getAttribute('data-type');
        var id = parseInt(viewBtn.getAttribute('data-id'));
        openPendingDetail(type, id);
        return;
    }
    var approveBtn = e.target.closest('.pending-approve-btn');
    if (approveBtn) {
        pendingActionTarget = parseInt(approveBtn.getAttribute('data-id'));
        pendingActionType = approveBtn.getAttribute('data-type');
        var arr = pendingActionType === 'wholesaler' ? pendingWholesalers : pendingDeliveryMen;
        var item = arr.find(function (x) { return x.id === pendingActionTarget; });
        if (!item) return;
        document.getElementById('pendingConfirmTitle').textContent = 'Approve ' + (pendingActionType === 'wholesaler' ? 'Wholesaler' : 'Delivery Man') + '?';
        document.getElementById('pendingConfirmDesc').innerHTML = 'Are you sure you want to approve <strong>' + item.businessName + '</strong>?';
        document.getElementById('pendingConfirmBtn').textContent = 'Approve';
        document.getElementById('pendingConfirmBtn').className = 'btn btn-sm btn-success';
        document.getElementById('pendingConfirmAction').value = 'approve';
        var modal = new bootstrap.Modal(document.getElementById('pendingConfirmModal'));
        modal.show();
        return;
    }
    var rejectBtn = e.target.closest('.pending-reject-btn');
    if (rejectBtn) {
        pendingActionTarget = parseInt(rejectBtn.getAttribute('data-id'));
        pendingActionType = rejectBtn.getAttribute('data-type');
        var arr2 = pendingActionType === 'wholesaler' ? pendingWholesalers : pendingDeliveryMen;
        var item2 = arr2.find(function (x) { return x.id === pendingActionTarget; });
        if (!item2) return;
        document.getElementById('pendingConfirmTitle').textContent = 'Reject ' + (pendingActionType === 'wholesaler' ? 'Wholesaler' : 'Delivery Man') + '?';
        document.getElementById('pendingConfirmDesc').innerHTML = 'Are you sure you want to reject <strong>' + item2.businessName + '</strong>?';
        document.getElementById('pendingConfirmBtn').textContent = 'Reject';
        document.getElementById('pendingConfirmBtn').className = 'btn btn-sm btn-danger';
        document.getElementById('pendingConfirmAction').value = 'reject';
        var modal = new bootstrap.Modal(document.getElementById('pendingConfirmModal'));
        modal.show();
        return;
    }
});

document.getElementById('pendingConfirmBtn')?.addEventListener('click', function () {
    doPendingAction(document.getElementById('pendingConfirmAction').value);
});

// Render on page load
if (document.getElementById('pendingWSTableBody')) {
    renderPendingWholesalers();
    renderPendingDeliveryMen();
    renderPendingStats();
}

// ============ Wholesaler Management ============

var wholesalersData = [
    { id: 1, shopName: 'City Mart Wholesale', owner: 'John Doe', contact: '+1 234 567 890', email: 'john@citymart.com', address: '123 Commerce St, Dhaka', status: 'Active', orders: 15, totalSpent: 285000, registered: '2025-11-15', lastActive: '2026-05-23' },
    { id: 2, shopName: 'Global Traders', owner: 'Sarah Rahman', contact: '+1 234 567 891', email: 'sarah@globaltraders.com', address: '456 Market Rd, Chittagong', status: 'Active', orders: 42, totalSpent: 890000, registered: '2025-09-01', lastActive: '2026-05-24' },
    { id: 3, shopName: 'Star Enterprises', owner: 'Mike Hasan', contact: '+1 234 567 892', email: 'mike@starenterprises.com', address: '789 Trade Ave, Khulna', status: 'Suspended', orders: 8, totalSpent: 125000, registered: '2026-01-20', lastActive: '2026-04-10' },
    { id: 4, shopName: 'Prime Wholesale', owner: 'Lisa Ahmed', contact: '+1 234 567 893', email: 'lisa@primewholesale.com', address: '321 Business Blvd, Dhaka', status: 'Active', orders: 27, totalSpent: 520000, registered: '2025-07-10', lastActive: '2026-05-22' },
    { id: 5, shopName: 'Metro Traders', owner: 'David Khan', contact: '+1 234 567 894', email: 'david@metrotraders.com', address: '654 Industrial Zone, Narayanganj', status: 'Active', orders: 33, totalSpent: 710000, registered: '2025-05-05', lastActive: '2026-05-24' },
    { id: 6, shopName: 'Delta Wholesale', owner: 'Nina Chowdhury', contact: '+1 234 567 895', email: 'nina@deltaws.com', address: '147 River Rd, Barisal', status: 'Suspended', orders: 3, totalSpent: 45000, registered: '2026-03-12', lastActive: '2026-03-28' },
    { id: 7, shopName: 'Royal Traders', owner: 'Omar Faruk', contact: '+1 234 567 896', email: 'omar@royaltraders.com', address: '258 King St, Sylhet', status: 'Active', orders: 19, totalSpent: 340000, registered: '2025-12-01', lastActive: '2026-05-21' },
    { id: 8, shopName: 'Summit Wholesale', owner: 'Priya Das', contact: '+1 234 567 897', email: 'priya@summitws.com', address: '369 Hill Rd, Rajshahi', status: 'Active', orders: 11, totalSpent: 198000, registered: '2026-02-18', lastActive: '2026-05-19' }
];

var wsFilter = 'All';
var wsSearch = '';
var wsPage = 1;
var wsPerPage = 5;

function getFilteredWholesalers() {
    return wholesalersData.filter(function (w) {
        if (wsFilter !== 'All' && w.status !== wsFilter) return false;
        if (wsSearch) {
            var q = wsSearch.toLowerCase();
            if (w.shopName.toLowerCase().indexOf(q) === -1 && w.owner.toLowerCase().indexOf(q) === -1 && w.contact.indexOf(q) === -1) return false;
        }
        return true;
    });
}

function renderWholesalers() {
    var tbody = document.getElementById('wholesalerTableBody');
    if (!tbody) return;
    var filtered = getFilteredWholesalers();
    var start = (wsPage - 1) * wsPerPage;
    var pageItems = filtered.slice(start, start + wsPerPage);
    tbody.innerHTML = '';
    if (pageItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">No wholesalers found.</td></tr>';
        renderWholesalerStats();
        renderWholesalerPagination();
        return;
    }
    pageItems.forEach(function (w) {
        var statusClass = w.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary';
        var toggleIcon = w.status === 'Active' ? 'bi-slash-circle' : 'bi-check-circle';
        var toggleTitle = w.status === 'Active' ? 'Suspend' : 'Activate';
        tbody.innerHTML +=
            '<tr>' +
            '<td class="ps-4 fw-bold">' + w.shopName + '<br><span class="small text-muted fw-normal">' + w.owner + '</span></td>' +
            '<td class="small">' + w.contact + '<br><span class="text-muted">' + w.email + '</span></td>' +
            '<td class="text-center">' + w.orders + '</td>' +
            '<td class="small">\u09F3' + w.totalSpent.toLocaleString() + '</td>' +
            '<td><span class="badge ' + statusClass + ' status-badge">' + w.status + '</span></td>' +
            '<td class="text-end pe-4" style="white-space:nowrap">' +
            '<button class="action-btn ws-view-btn me-1" data-ws-id="' + w.id + '" title="View Details"><i class="bi bi-eye"></i></button>' +
            '<button class="action-btn ws-toggle-btn" data-ws-id="' + w.id + '" title="' + toggleTitle + '"><i class="bi ' + toggleIcon + '"></i></button>' +
            '</td></tr>';
    });
    renderWholesalerStats();
    renderWholesalerPagination();
}

function renderWholesalerStats() {
    var total = wholesalersData.length;
    var active = wholesalersData.filter(function (w) { return w.status === 'Active'; }).length;
    var suspended = wholesalersData.filter(function (w) { return w.status === 'Suspended'; }).length;
    var totalOrders = wholesalersData.reduce(function (sum, w) { return sum + (w.orders || 0); }, 0);
    var el = document.getElementById('wsTotal');
    if (!el) return;
    el.textContent = total;
    document.getElementById('wsActive').textContent = active;
    document.getElementById('wsSuspended').textContent = suspended;
    document.getElementById('wsTotalOrders').textContent = totalOrders;
}

function renderWholesalerPagination() {
    var container = document.getElementById('wsPagination');
    if (!container) return;
    var filtered = getFilteredWholesalers();
    var totalPages = Math.ceil(filtered.length / wsPerPage);
    if (totalPages <= 1) { container.innerHTML = ''; return; }
    var html = '<button class="page-btn"' + (wsPage === 1 ? ' disabled' : '') + ' onclick="changeWsPage(' + (wsPage - 1) + ')">\u2190 Previous</button>';
    for (var i = 1; i <= totalPages; i++) {
        html += '<button class="page-btn' + (i === wsPage ? ' active' : '') + '" onclick="changeWsPage(' + i + ')">' + i + '</button>';
    }
    html += '<button class="page-btn"' + (wsPage === totalPages ? ' disabled' : '') + ' onclick="changeWsPage(' + (wsPage + 1) + ')">Next \u2192</button>';
    container.innerHTML = html;
}

function changeWsPage(page) {
    wsPage = page;
    renderWholesalers();
}

function openWholesalerDetail(id) {
    var w = wholesalersData.find(function (ws) { return ws.id === id; });
    if (!w) return;
    document.getElementById('wsDetailName').textContent = w.shopName;
    document.getElementById('wsDetailOwner').textContent = w.owner;
    document.getElementById('wsDetailContact').textContent = w.contact;
    document.getElementById('wsDetailEmail').textContent = w.email;
    document.getElementById('wsDetailAddress').textContent = w.address;
    document.getElementById('wsDetailOrders').textContent = w.orders;
    document.getElementById('wsDetailSpent').textContent = '\u09F3' + w.totalSpent.toLocaleString();
    document.getElementById('wsDetailRegistered').textContent = w.registered;
    document.getElementById('wsDetailLastActive').textContent = w.lastActive;
    var badgeClass = w.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary';
    document.getElementById('wsDetailStatus').innerHTML = '<span class="badge ' + badgeClass + ' status-badge">' + w.status + '</span>';
    var modal = new bootstrap.Modal(document.getElementById('wholesalerDetailModal'));
    modal.show();
}

var wsToggleTarget = null;

// Delegated clicks
document.getElementById('wholesalerTableBody')?.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('.ws-view-btn');
    if (viewBtn) {
        openWholesalerDetail(parseInt(viewBtn.getAttribute('data-ws-id')));
        return;
    }
    var toggleBtn = e.target.closest('.ws-toggle-btn');
    if (toggleBtn) {
        var id = parseInt(toggleBtn.getAttribute('data-ws-id'));
        var w = wholesalersData.find(function (ws) { return ws.id === id; });
        if (w) {
            wsToggleTarget = id;
            var action = w.status === 'Active' ? 'Suspend' : 'Activate';
            var actionLower = action.toLowerCase();
            document.getElementById('wsToggleAction').textContent = action;
            document.getElementById('wsToggleName').textContent = w.shopName;
            document.getElementById('wsToggleDesc').innerHTML = 'Are you sure you want to ' + actionLower + ' <strong>' + w.shopName + '</strong>?';
            document.getElementById('wsToggleBtn').textContent = action;
            document.getElementById('wsToggleBtn').className = 'btn btn-sm ' + (action === 'Suspend' ? 'btn-warning' : 'btn-success');
            var modal = new bootstrap.Modal(document.getElementById('wholesalerToggleModal'));
            modal.show();
        }
    }
});

document.getElementById('wsToggleBtn')?.addEventListener('click', function () {
    var w = wholesalersData.find(function (ws) { return ws.id === wsToggleTarget; });
    if (w) {
        w.status = w.status === 'Active' ? 'Suspended' : 'Active';
        renderWholesalers();
        showToast('"' + w.shopName + '" ' + (w.status === 'Active' ? 'activated' : 'suspended') + '!');
    }
    var modal = bootstrap.Modal.getInstance(document.getElementById('wholesalerToggleModal'));
    if (modal) modal.hide();
});

// Search input
document.getElementById('wsSearchInput')?.addEventListener('input', function () {
    wsSearch = this.value;
    wsPage = 1;
    renderWholesalers();
});

// Status filter
document.getElementById('wsFilterSelect')?.addEventListener('change', function () {
    wsFilter = this.value;
    wsPage = 1;
    renderWholesalers();
});

// Render on page load
if (document.getElementById('wholesalerTableBody')) {
    renderWholesalers();
}
if (document.getElementById('deliveryManTableBody')) {
    renderDeliveryMen();
}

// ========== Delivery Personnel Event Listeners ==========
document.getElementById('deliveryManTableBody')?.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('.view-delivery-btn');
    if (viewBtn) {
        openDeliveryDetail(parseInt(viewBtn.getAttribute('data-id')));
        return;
    }
    var toggleBtn = e.target.closest('.toggle-delivery-btn');
    if (toggleBtn) {
        openDeliveryToggle(parseInt(toggleBtn.getAttribute('data-id')));
    }
});

document.getElementById('deliveryToggleBtn')?.addEventListener('click', confirmDeliveryToggle);

document.getElementById('deliverySearchInput')?.addEventListener('input', function () {
    deliveryManPagination.current = 1;
    filterDeliveryMen();
});

document.getElementById('deliveryStatusFilter')?.addEventListener('change', function () {
    deliveryManPagination.current = 1;
    filterDeliveryMen();
});

document.getElementById('deliveryManPagination')?.addEventListener('click', function (e) {
    var link = e.target.closest('.page-link');
    if (!link) return;
    e.preventDefault();
    var page = parseInt(link.getAttribute('data-page'));
    if (page && page >= 1) {
        var totalPages = Math.ceil(deliveryManFiltered.length / deliveryManPagination.perPage) || 1;
        if (page <= totalPages) {
            deliveryManPagination.current = page;
            renderDeliveryMen();
        }
    }
});

// ========== Reports Page Event Listeners ==========
document.getElementById('salesPagination')?.addEventListener('click', function (e) {
    var link = e.target.closest('.page-link');
    if (!link) return;
    e.preventDefault();
    var page = parseInt(link.getAttribute('data-spage'));
    if (page && page >= 1) {
        var totalPages = Math.ceil(salesReportData.length / salesPagination.perPage) || 1;
        if (page <= totalPages) {
            salesPagination.current = page;
            renderSalesReport();
        }
    }
});

document.getElementById('wsReportPagination')?.addEventListener('click', function (e) {
    var link = e.target.closest('.page-link');
    if (!link) return;
    e.preventDefault();
    var page = parseInt(link.getAttribute('data-wpage'));
    if (page && page >= 1) {
        var totalPages = Math.ceil(wholesalerReportData.length / wsReportPagination.perPage) || 1;
        if (page <= totalPages) {
            wsReportPagination.current = page;
            renderWholesalerReport();
        }
    }
});

// Report tab navigation
document.getElementById('reportTabs')?.addEventListener('click', function (e) {
    var link = e.target.closest('.nav-link');
    if (!link) return;
    e.preventDefault();
    var tab = link.getAttribute('data-tab');
    if (!tab) return;
    document.querySelectorAll('#reportTabs .nav-link').forEach(function (l) { l.classList.remove('active'); });
    link.classList.add('active');
    document.querySelectorAll('.report-section').forEach(function (s) {
        var section = s.getAttribute('data-section');
        s.style.display = (tab === 'overview' || section === tab) ? '' : 'none';
    });
});

// Render on page load
if (document.getElementById('salesReportBody')) {
    renderSalesReport();
    renderOngoingDeliveriesReport();
    renderCashLogReport();
    renderWholesalerReport();
    // Activate Overview tab by default
    document.querySelectorAll('.report-section').forEach(function (s) { s.style.display = ''; });
}

// ========== Delivery Personnel Management ==========
var deliveryMenData = [
    { id: 1, name: 'Rajesh Kumar', businessName: 'Speed Delivery Co.', contact: '9876543210', email: 'rajesh@speeddel.com', address: '12 MG Road, Mumbai', vehicle: 'Truck', status: 'Available', ordersCompleted: 156, rating: 4.8, joinedDate: '2024-01-15', totalEarnings: 285000 },
    { id: 2, name: 'Suresh Patel', businessName: 'QuickShip Logistics', contact: '9876543211', email: 'suresh@quickship.com', address: '45 River Street, Delhi', vehicle: 'Van', status: 'On Delivery', ordersCompleted: 98, rating: 4.5, joinedDate: '2024-03-10', totalEarnings: 172000 },
    { id: 3, name: 'Amit Singh', businessName: 'Last Mile Express', contact: '9876543212', email: 'amit@lastmile.in', address: '78 Lake View, Bangalore', vehicle: 'Motorcycle', status: 'Offline', ordersCompleted: 212, rating: 4.9, joinedDate: '2023-11-20', totalEarnings: 410000 }
];
var deliveryManPagination = { current: 1, perPage: 5 };
var deliveryManFiltered = [];

function renderDeliveryStats() {
    var cards = document.getElementById('deliveryStatsCards');
    if (!cards) return;
    var total = deliveryManFiltered.length;
    var available = deliveryManFiltered.filter(function (d) { return d.status === 'Available'; }).length;
    var onDelivery = deliveryManFiltered.filter(function (d) { return d.status === 'On Delivery'; }).length;
    var offline = deliveryManFiltered.filter(function (d) { return d.status === 'Offline'; }).length;
    cards.innerHTML = '<div class="row g-3">' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-primary bg-opacity-10 p-2 me-2"><i class="bi bi-people-fill text-primary fs-5"></i></div><div><small class="text-secondary d-block">Total Personnel</small><span class="fw-bold fs-5">' + total + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-success bg-opacity-10 p-2 me-2"><i class="bi bi-check-circle-fill text-success fs-5"></i></div><div><small class="text-secondary d-block">Available</small><span class="fw-bold fs-5">' + available + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-warning bg-opacity-10 p-2 me-2"><i class="bi bi-truck text-warning fs-5"></i></div><div><small class="text-secondary d-block">On Delivery</small><span class="fw-bold fs-5">' + onDelivery + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-secondary bg-opacity-10 p-2 me-2"><i class="bi bi-clock text-secondary fs-5"></i></div><div><small class="text-secondary d-block">Offline</small><span class="fw-bold fs-5">' + offline + '</span></div></div></div></div></div></div>';
}

function openDeliveryDetail(id) {
    var d = deliveryMenData.find(function (x) { return x.id === id; });
    if (!d) return;
    document.getElementById('delDetailName').textContent = d.name;
    document.getElementById('delDetailBusiness').textContent = d.businessName || '—';
    document.getElementById('delDetailContact').textContent = d.contact;
    document.getElementById('delDetailEmail').textContent = d.email;
    document.getElementById('delDetailAddress').textContent = d.address || '—';
    document.getElementById('delDetailVehicle').textContent = d.vehicle;
    document.getElementById('delDetailStatus').textContent = d.status;
    document.getElementById('delDetailStatus').className = 'badge bg-' + (d.status === 'Available' ? 'success' : d.status === 'On Delivery' ? 'warning text-dark' : 'secondary');
    document.getElementById('delDetailOrders').textContent = d.ordersCompleted;
    document.getElementById('delDetailRating').textContent = d.rating.toFixed(1);
    document.getElementById('delDetailJoined').textContent = d.joinedDate;
    document.getElementById('delDetailEarnings').textContent = '\u09F3' + d.totalEarnings.toLocaleString();
    var modal = new bootstrap.Modal(document.getElementById('deliveryDetailModal'));
    modal.show();
}

function openDeliveryToggle(id) {
    var d = deliveryMenData.find(function (x) { return x.id === id; });
    if (!d) return;
    pendingActionTarget = id;
    document.getElementById('deliveryToggleName').textContent = d.name;
    document.getElementById('deliveryToggleNewStatus').textContent = d.status === 'Offline' ? 'Active' : 'Offline';
    var modal = new bootstrap.Modal(document.getElementById('deliveryToggleModal'));
    modal.show();
}

function confirmDeliveryToggle() {
    var d = deliveryMenData.find(function (x) { return x.id === pendingActionTarget; });
    if (!d) return;
    d.status = d.status === 'Offline' ? 'Available' : 'Offline';
    pendingActionTarget = null;
    showToast('"' + d.name + '" status updated to ' + d.status);
    renderDeliveryMen();
    var modal = bootstrap.Modal.getInstance(document.getElementById('deliveryToggleModal'));
    if (modal) modal.hide();
}

function filterDeliveryMen() {
    var q = (document.getElementById('deliverySearchInput') || {}).value || '';
    var s = (document.getElementById('deliveryStatusFilter') || {}).value || '';
    deliveryManFiltered = deliveryMenData.filter(function (d) {
        var match = true;
        if (q) {
            var lq = q.toLowerCase();
            match = d.name.toLowerCase().indexOf(lq) !== -1 ||
                    (d.businessName || '').toLowerCase().indexOf(lq) !== -1 ||
                    d.contact.indexOf(q) !== -1 ||
                    d.email.toLowerCase().indexOf(lq) !== -1;
        }
        if (match && s) match = d.status === s;
        return match;
    });
    deliveryManPagination.current = 1;
    renderDeliveryMen();
}

function renderDeliveryMen() {
    filterDeliveryMen();
    renderDeliveryStats();

    var start = (deliveryManPagination.current - 1) * deliveryManPagination.perPage;
    var pageItems = deliveryManFiltered.slice(start, start + deliveryManPagination.perPage);
    var tbody = document.getElementById('deliveryManTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (pageItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-secondary">No delivery personnel found.</td></tr>';
    } else {
        pageItems.forEach(function (d) {
            var badge = 'bg-' + (d.status === 'Available' ? 'success' : d.status === 'On Delivery' ? 'warning text-dark' : 'secondary');
            var stars = '';
            var full = Math.floor(d.rating);
            for (var i = 0; i < full; i++) stars += '<i class="bi bi-star-fill text-warning small me-1"></i>';
            if (d.rating % 1 >= 0.5) stars += '<i class="bi bi-star-half text-warning small me-1"></i>';
            tbody.innerHTML += '<tr>' +
                '<td><div class="d-flex align-items-center"><div class="avatar-circle bg-primary bg-opacity-10 text-primary fw-bold me-2">' + d.name.charAt(0) + '</div><div><span class="fw-medium">' + d.name + '</span><br><small class="text-secondary">' + (d.businessName || '') + '</small></div></div></td>' +
                '<td>' + d.contact + '</td>' +
                '<td>' + d.vehicle + '</td>' +
                '<td><span class="badge ' + badge + '">' + d.status + '</span></td>' +
                '<td>' + d.ordersCompleted + '</td>' +
                '<td>' + stars + '<small class="text-secondary ms-1">(' + d.rating.toFixed(1) + ')</small></td>' +
                '<td class="text-end"><button class="btn btn-sm btn-outline-info me-1 view-delivery-btn" data-id="' + d.id + '" title="View"><i class="bi bi-eye"></i></button><button class="btn btn-sm btn-outline-secondary toggle-delivery-btn" data-id="' + d.id + '" title="Toggle Status"><i class="bi bi-' + (d.status === 'Offline' ? 'play-fill' : 'pause-fill') + '"></i></button></td></tr>';
        });
    }

    // Pagination
    var totalPages = Math.ceil(deliveryManFiltered.length / deliveryManPagination.perPage) || 1;
    var pg = document.getElementById('deliveryManPagination');
    if (pg) {
        pg.innerHTML = '';
        var prevDisabled = deliveryManPagination.current <= 1 ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + prevDisabled + '"><a class="page-link" href="#" data-page="' + (deliveryManPagination.current - 1) + '">Prev</a></li>';
        for (var i = 1; i <= totalPages; i++) {
            pg.innerHTML += '<li class="page-item' + (i === deliveryManPagination.current ? ' active' : '') + '"><a class="page-link" href="#" data-page="' + i + '">' + i + '</a></li>';
        }
        var nextDisabled = deliveryManPagination.current >= totalPages ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + nextDisabled + '"><a class="page-link" href="#" data-page="' + (deliveryManPagination.current + 1) + '">Next</a></li>';
    }

    // Stats footer
    var info = document.getElementById('deliveryManPageInfo');
    if (info) info.textContent = 'Showing ' + (start + 1) + '–' + Math.min(start + deliveryManPagination.perPage, deliveryManFiltered.length) + ' of ' + deliveryManFiltered.length + ' delivery personnel';
}

// ========== Delivery Cash Tracking ==========
function renderDeliveryCashStats() {
    var el = document.getElementById('deliveryCashStatsCards');
    if (!el) return;
    var totalCollected = getDeliveryCashTotal();
    var totalDeposited = getDepositTotal('Verified');
    var totalPending = totalCollected - totalDeposited;
    el.innerHTML = '<div class="row g-3 mb-3">' +
        '<div class="col-md-4 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-success bg-opacity-10 p-2 me-2"><i class="bi bi-cash-coin text-success fs-5"></i></div><div><small class="text-secondary d-block">Total Collected</small><span class="fw-bold fs-5 text-success">\u09F3' + totalCollected.toLocaleString() + '</span></div></div></div></div></div>' +
        '<div class="col-md-4 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-primary bg-opacity-10 p-2 me-2"><i class="bi bi-bank text-primary fs-5"></i></div><div><small class="text-secondary d-block">Deposited to Office</small><span class="fw-bold fs-5 text-primary">\u09F3' + totalDeposited.toLocaleString() + '</span></div></div></div></div></div>' +
        '<div class="col-md-4 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 ' + (totalPending > 0 ? 'bg-warning' : 'bg-success') + ' bg-opacity-10 p-2 me-2"><i class="bi bi-' + (totalPending > 0 ? 'exclamation-triangle text-warning' : 'check-circle text-success') + ' fs-5"></i></div><div><small class="text-secondary d-block">Outstanding Balance</small><span class="fw-bold fs-5 ' + (totalPending > 0 ? 'text-warning' : 'text-success') + '">\u09F3' + totalPending.toLocaleString() + '</span></div></div></div></div></div></div>';
}

function renderOngoingDeliveries() {
    var tbody = document.getElementById('ongoingDeliveriesBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    var active = ongoingDeliveryOrders.filter(function (o) { return o.status !== 'Delivered'; });
    if (active.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No ongoing deliveries.</td></tr>';
        return;
    }
    active.forEach(function (o) {
        var statusBadge = 'bg-' + (o.status === 'Out for Delivery' ? 'warning text-dark' : o.status === 'Picked Up' ? 'info' : 'success');
        var cashBadge = 'bg-' + (o.cashStatus === 'Collected' ? 'success' : 'warning text-dark');
        var cashIcon = o.cashStatus === 'Collected' ? 'bi-check-circle' : 'bi-clock';
        var dmName = getDeliveryManName(o.deliveryManId);
        tbody.innerHTML += '<tr>' +
            '<td class="ps-4 fw-medium">#' + o.id + '</td>' +
            '<td>' + dmName + '</td>' +
            '<td>' + o.destination + '</td>' +
            '<td><span class="badge ' + statusBadge + '">' + o.status + '</span></td>' +
            '<td><span class="badge ' + cashBadge + '"><i class="bi ' + cashIcon + ' me-1"></i>' + o.cashStatus + '</span></td>' +
            '<td class="text-end">\u09F3' + (o.amount || 0).toLocaleString() + '</td>' +
            '<td class="text-end pe-4"><button class="btn btn-sm btn-outline-success mark-complete-btn" data-order-id="' + o.id + '" title="Mark Complete & Track Cash"><i class="bi bi-check2-square me-1"></i>Complete</button></td></tr>';
    });
}

function renderPerManCashSummary() {
    var el = document.getElementById('cashSummaryContainer');
    if (!el) return;
    el.innerHTML = '';
    deliveryMenData.forEach(function (dm) {
        var collected = getDeliveryManCashCollected(dm.id);
        var deposited = getDeliveryManCashDeposited(dm.id);
        var pending = collected - deposited;
        var balanceOk = pending === 0;
        var statusIcon = balanceOk ? 'bi-check-circle-fill text-success' : 'bi-exclamation-triangle-fill text-warning';
        el.innerHTML +=
            '<div class="d-flex justify-content-between align-items-center px-3 py-2 border-bottom small">' +
            '<div><span class="fw-semibold">' + dm.name + '</span> <span class="' + (balanceOk ? 'text-success' : 'text-warning') + '"><i class="bi ' + statusIcon + ' ms-1"></i></span></div>' +
            '<div class="text-end"><small class="text-muted">Collected </small><span class="text-success fw-bold">\u09F3' + collected.toLocaleString() + '</span> <small class="text-muted">| Deposited </small><span class="text-primary fw-bold">\u09F3' + deposited.toLocaleString() + '</span> <small class="text-muted">| Pending </small><span class="' + (balanceOk ? 'text-success' : 'text-warning') + ' fw-bold">\u09F3' + pending.toLocaleString() + '</span></div></div>';
    });
    var totalCol = getDeliveryCashTotal();
    var totalDep = getDepositTotal('Verified');
    var totalPen = totalCol - totalDep;
    el.innerHTML += '<div class="d-flex justify-content-between px-3 py-2 fw-bold bg-light bg-opacity-50 small"><div>Grand Total</div><div><span class="text-success">\u09F3' + totalCol.toLocaleString() + '</span> | <span class="text-primary">\u09F3' + totalDep.toLocaleString() + '</span> | <span class="' + (totalPen === 0 ? 'text-success' : 'text-warning') + '">\u09F3' + totalPen.toLocaleString() + '</span></div></div>';
}

function renderFinishedDeliveries() {
    var tbody = document.getElementById('finishedDeliveriesBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (finishedDeliveries.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No completed deliveries yet.</td></tr>';
        return;
    }
    finishedDeliveries.slice().reverse().forEach(function (f) {
        var cashBadge = 'bg-' + (f.cashStatus === 'Collected' ? 'success' : 'warning text-dark');
        var dmName = getDeliveryManName(f.deliveryManId);
        var cashBtn = '';
        if (f.cashStatus === 'Pending Collection') {
            cashBtn = '<button class="btn btn-sm btn-outline-warning mark-cash-collected-btn" data-order-id="' + f.id + '"><i class="bi bi-cash me-1"></i>Mark Collected</button>';
        } else {
            cashBtn = '<span class="text-success small"><i class="bi bi-check-circle me-1"></i>Collected</span>';
        }
        tbody.innerHTML += '<tr>' +
            '<td class="ps-4 fw-medium">#' + f.id + '</td>' +
            '<td>' + dmName + '</td>' +
            '<td>' + f.destination + '</td>' +
            '<td>\u09F3' + (f.amount || 0).toLocaleString() + '</td>' +
            '<td>' + f.deliveredAt + '</td>' +
            '<td><span class="badge ' + cashBadge + '">' + f.cashStatus + '</span></td>' +
            '<td class="text-end pe-4">' + cashBtn + '</td></tr>';
    });
}

function renderCashDeposits() {
    var tbody = document.getElementById('cashDepositsBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (deliveryCashDeposits.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">No deposits recorded yet.</td></tr>';
        return;
    }
    deliveryCashDeposits.slice().reverse().forEach(function (d) {
        var dmName = getDeliveryManName(d.deliveryManId);
        var statusBadge = 'bg-' + (d.status === 'Verified' ? 'success' : 'warning text-dark');
        var verifyBtn = '';
        if (d.status === 'Pending') {
            verifyBtn = '<button class="btn btn-sm btn-outline-success verify-deposit-btn" data-deposit-id="' + d.id + '"><i class="bi bi-check-lg me-1"></i>Verify</button>';
        } else {
            verifyBtn = '<span class="text-success small"><i class="bi bi-shield-check me-1"></i>Verified</span>';
        }
        tbody.innerHTML += '<tr>' +
            '<td class="ps-4">#' + d.id + '</td>' +
            '<td>' + dmName + '</td>' +
            '<td>\u09F3' + d.amount.toLocaleString() + '</td>' +
            '<td>' + d.date + ' ' + d.time + '</td>' +
            '<td>' + d.depositedTo + '</td>' +
            '<td><span class="badge ' + statusBadge + '">' + d.status + '</span></td>' +
            '<td class="text-end pe-4">' + verifyBtn + '</td></tr>';
    });
}

function renderCompleteDeliveryUI() {
    renderDeliveryCashStats();
    renderOngoingDeliveries();
    renderPerManCashSummary();
    renderFinishedDeliveries();
    renderCashDeposits();
}

function markDeliveryComplete(orderId) {
    var idx = -1;
    for (var i = 0; i < ongoingDeliveryOrders.length; i++) {
        if (ongoingDeliveryOrders[i].id === orderId) { idx = i; break; }
    }
    if (idx === -1) { showToast('Order not found', 'error'); return; }
    var order = ongoingDeliveryOrders[idx];
    var now = new Date();
    var dateStr = now.toISOString().slice(0, 10);
    var timeStr = now.toTimeString().slice(0, 5);
    var newOrder = {
        id: order.id,
        deliveryManId: order.deliveryManId,
        destination: order.destination,
        amount: order.amount || 0,
        deliveredAt: dateStr + ' ' + timeStr,
        cashStatus: 'Pending Collection'
    };
    finishedDeliveries.push(newOrder);
    ongoingDeliveryOrders.splice(idx, 1);
    var dm = deliveryMenData.find(function (x) { return x.id === order.deliveryManId; });
    if (dm) dm.ordersCompleted = (dm.ordersCompleted || 0) + 1;
    saveDeliveryCashData();
    renderCompleteDeliveryUI();
    showToast('Order #' + orderId + ' marked as complete! Cash: Pending Collection');
    var numId = parseInt(orderId.replace('ORD-', ''));
    var orderData = ordersData.find(function (o) { return o.id === numId; });
    if (orderData) {
        orderData.status = 'Delivered';
        renderOrders();
    }
}

function recordCashDeposit() {
    var dmId = parseInt(document.getElementById('depositDeliveryMan').value);
    var amount = parseFloat(document.getElementById('depositAmount').value);
    var date = document.getElementById('depositDate').value;
    var time = document.getElementById('depositTime').value;
    if (!dmId || !amount || !date || !time) { showToast('Please fill all fields', 'error'); return; }
    deliveryCashDeposits.push({
        id: deliveryNextDepositId++,
        deliveryManId: dmId,
        amount: amount,
        date: date,
        time: time,
        depositedTo: 'Admin',
        status: 'Pending'
    });
    saveDeliveryCashData();
    var modal = bootstrap.Modal.getInstance(document.getElementById('recordDepositModal'));
    if (modal) modal.hide();
    renderCompleteDeliveryUI();
    showToast('Deposit recorded! Pending verification.');
}

function verifyDeposit(depositId) {
    for (var i = 0; i < deliveryCashDeposits.length; i++) {
        if (deliveryCashDeposits[i].id === depositId) {
            deliveryCashDeposits[i].status = 'Verified';
            saveDeliveryCashData();
            renderCompleteDeliveryUI();
            showToast('Deposit #' + depositId + ' verified!');
            return;
        }
    }
    showToast('Deposit not found', 'error');
}

function markCashCollected(orderId) {
    for (var i = 0; i < finishedDeliveries.length; i++) {
        if (finishedDeliveries[i].id === orderId) {
            finishedDeliveries[i].cashStatus = 'Collected';
            saveDeliveryCashData();
            renderCompleteDeliveryUI();
            showToast('Cash collected for order #' + orderId + '!');
            return;
        }
    }
    showToast('Order not found', 'error');
}

// Delivery page event listeners
document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('ongoingDeliveriesBody')) {
        renderCompleteDeliveryUI();
        document.getElementById('ongoingDeliveriesBody')?.addEventListener('click', function (e) {
            var btn = e.target.closest('.mark-complete-btn');
            if (btn) {
                var orderId = btn.getAttribute('data-order-id');
                if (confirm('Mark #' + orderId + ' as complete and track cash?')) {
                    markDeliveryComplete(orderId);
                }
            }
        });
        document.getElementById('finishedDeliveriesBody')?.addEventListener('click', function (e) {
            var btn = e.target.closest('.mark-cash-collected-btn');
            if (btn) {
                var orderId = btn.getAttribute('data-order-id');
                if (confirm('Mark cash as collected for #' + orderId + '?')) {
                    markCashCollected(orderId);
                }
            }
        });
    }
});

// Cash Deposits verify delegation — available on any page with cashDepositsBody
document.getElementById('cashDepositsBody')?.addEventListener('click', function (e) {
    var btn = e.target.closest('.verify-deposit-btn');
    if (btn) {
        var depositId = parseInt(btn.getAttribute('data-deposit-id'));
        if (confirm('Verify deposit #' + depositId + '?')) {
            verifyDeposit(depositId);
        }
    }
});

// Record Deposit button — available on delivery-cash.html or delivery.html
document.getElementById('recordDepositBtn')?.addEventListener('click', function () {
    var now = new Date();
    document.getElementById('depositDate').value = now.toISOString().slice(0, 10);
    document.getElementById('depositTime').value = now.toTimeString().slice(0, 5);
    var sel = document.getElementById('depositDeliveryMan');
    sel.innerHTML = '<option value="">Select Delivery Man</option>';
    deliveryMenData.forEach(function (dm) {
        sel.innerHTML += '<option value="' + dm.id + '">' + dm.name + '</option>';
    });
    new bootstrap.Modal(document.getElementById('recordDepositModal')).show();
});

// Confirm Deposit button — available anywhere the modal exists
document.getElementById('confirmDepositBtn')?.addEventListener('click', recordCashDeposit);

// ========== Reports Management ==========
var salesReportData = [
    { date: '2026-05-24', orders: 48, wholesalers: 12, paid: 40, unpaid: 8, revenue: 12450, status: 'completed' },
    { date: '2026-05-23', orders: 42, wholesalers: 10, paid: 35, unpaid: 7, revenue: 10120, status: 'completed' },
    { date: '2026-05-22', orders: 55, wholesalers: 14, paid: 50, unpaid: 5, revenue: 15200, status: 'completed' },
    { date: '2026-05-21', orders: 38, wholesalers: 9, paid: 32, unpaid: 6, revenue: 8900, status: 'completed' },
    { date: '2026-05-20', orders: 61, wholesalers: 16, paid: 58, unpaid: 3, revenue: 18750, status: 'completed' },
    { date: '2026-05-19', orders: 44, wholesalers: 11, paid: 38, unpaid: 6, revenue: 11200, status: 'completed' },
    { date: '2026-05-18', orders: 50, wholesalers: 13, paid: 45, unpaid: 5, revenue: 13500, status: 'completed' },
    { date: '2026-05-17', orders: 36, wholesalers: 8, paid: 30, unpaid: 6, revenue: 7800, status: 'completed' },
    { date: '2026-05-16', orders: 47, wholesalers: 12, paid: 40, unpaid: 7, revenue: 11900, status: 'completed' },
    { date: '2026-05-15', orders: 53, wholesalers: 15, paid: 48, unpaid: 5, revenue: 14100, status: 'completed' },
    { date: '2026-05-14', orders: 39, wholesalers: 10, paid: 33, unpaid: 6, revenue: 9700, status: 'completed' },
    { date: '2026-05-13', orders: 62, wholesalers: 17, paid: 56, unpaid: 6, revenue: 16800, status: 'completed' },
    { date: '2026-05-12', orders: 45, wholesalers: 11, paid: 40, unpaid: 5, revenue: 11800, status: 'completed' },
    { date: '2026-05-11', orders: 33, wholesalers: 8, paid: 28, unpaid: 5, revenue: 8200, status: 'completed' },
    { date: '2026-05-10', orders: 57, wholesalers: 15, paid: 52, unpaid: 5, revenue: 16100, status: 'completed' },
    { date: '2026-05-09', orders: 41, wholesalers: 10, paid: 36, unpaid: 5, revenue: 10500, status: 'completed' },
    { date: '2026-05-08', orders: 49, wholesalers: 13, paid: 42, unpaid: 7, revenue: 12900, status: 'completed' },
    { date: '2026-05-07', orders: 35, wholesalers: 9, paid: 29, unpaid: 6, revenue: 8800, status: 'completed' },
    { date: '2026-05-06', orders: 58, wholesalers: 16, paid: 53, unpaid: 5, revenue: 15400, status: 'completed' },
    { date: '2026-05-05', orders: 46, wholesalers: 12, paid: 39, unpaid: 7, revenue: 11300, status: 'completed' },
    { date: '2026-05-04', orders: 52, wholesalers: 14, paid: 47, unpaid: 5, revenue: 13800, status: 'completed' },
    { date: '2026-05-03', orders: 40, wholesalers: 10, paid: 34, unpaid: 6, revenue: 9900, status: 'completed' },
    { date: '2026-05-02', orders: 63, wholesalers: 17, paid: 58, unpaid: 5, revenue: 17200, status: 'completed' },
    { date: '2026-05-01', orders: 37, wholesalers: 9, paid: 31, unpaid: 6, revenue: 9100, status: 'completed' },
    { date: '2026-04-30', orders: 54, wholesalers: 14, paid: 49, unpaid: 5, revenue: 14600, status: 'completed' },
    { date: '2026-04-29', orders: 43, wholesalers: 11, paid: 37, unpaid: 6, revenue: 10800, status: 'completed' },
    { date: '2026-04-28', orders: 60, wholesalers: 16, paid: 55, unpaid: 5, revenue: 16500, status: 'completed' },
    { date: '2026-04-27', orders: 34, wholesalers: 8, paid: 28, unpaid: 6, revenue: 8500, status: 'completed' },
    { date: '2026-04-26', orders: 51, wholesalers: 13, paid: 46, unpaid: 5, revenue: 13200, status: 'completed' },
    { date: '2026-04-25', orders: 47, wholesalers: 12, paid: 41, unpaid: 6, revenue: 12100, status: 'completed' }
];
var ongoingDeliveryOrders = [
    { id: 'ORD-7840', deliveryManId: 2, destination: '123 Business Ave, Delhi', amount: 1240, status: 'Out for Delivery', cashStatus: 'Pending Collection' },
    { id: 'ORD-7839', deliveryManId: 1, destination: '45 MG Road, Mumbai', amount: 890, status: 'Picked Up', cashStatus: 'Collected' },
    { id: 'ORD-7838', deliveryManId: 3, destination: '78 Lake View, Bangalore', amount: 2100, status: 'Delivered', cashStatus: 'Collected' },
    { id: 'ORD-7837', deliveryManId: 1, destination: '22 Park Street, Kolkata', amount: 670, status: 'Out for Delivery', cashStatus: 'Pending Collection' },
    { id: 'ORD-7836', deliveryManId: 2, destination: '56 Industrial Area, Pune', amount: 1850, status: 'Picked Up', cashStatus: 'Pending Collection' },
    { id: 'ORD-7835', deliveryManId: 1, destination: '18 Ring Road, Chennai', amount: 920, status: 'Out for Delivery', cashStatus: 'Pending Collection' },
    { id: 'ORD-7834', deliveryManId: 3, destination: '92 Green Avenue, Hyderabad', amount: 1500, status: 'Picked Up', cashStatus: 'Pending Collection' },
    { id: 'ORD-7833', deliveryManId: 2, destination: '34 Lake Gardens, Ahmedabad', amount: 2100, status: 'Delivered', cashStatus: 'Collected' },
    { id: 'ORD-7832', deliveryManId: 1, destination: '67 Jubilee Hills, Hyderabad', amount: 1750, status: 'Out for Delivery', cashStatus: 'Pending Collection' },
    { id: 'ORD-7831', deliveryManId: 3, destination: '15 Marine Drive, Kochi', amount: 640, status: 'Picked Up', cashStatus: 'Pending Collection' }
];
var cashLogData = [
    { deliveryManId: 1, collected: 5300, pending: 1800 },
    { deliveryManId: 2, collected: 5250, pending: 1900 },
    { deliveryManId: 3, collected: 1600, pending: 400 }
];
// ========== Delivery Cash Tracking ==========
var deliveryCashDeposits = JSON.parse(localStorage.getItem('admin_delivery_deposits')) || [
    { id: 1, deliveryManId: 1, amount: 2000, date: '2026-06-05', time: '14:30', depositedTo: 'Admin', status: 'Verified' },
    { id: 2, deliveryManId: 1, amount: 1500, date: '2026-06-06', time: '10:15', depositedTo: 'Admin', status: 'Verified' },
    { id: 3, deliveryManId: 2, amount: 1800, date: '2026-06-05', time: '16:00', depositedTo: 'Admin', status: 'Verified' },
    { id: 4, deliveryManId: 3, amount: 800, date: '2026-06-06', time: '12:45', depositedTo: 'Admin', status: 'Pending' },
    { id: 5, deliveryManId: 2, amount: 2200, date: '2026-06-07', time: '09:30', depositedTo: 'Admin', status: 'Pending' },
    { id: 6, deliveryManId: 1, amount: 1000, date: '2026-06-07', time: '15:00', depositedTo: 'Admin', status: 'Pending' }
];
var deliveryNextDepositId = deliveryCashDeposits.length + 1;

var finishedDeliveries = JSON.parse(localStorage.getItem('admin_finished_deliveries')) || [
    { id: 'ORD-7829', deliveryManId: 1, destination: '12 Park Avenue, Delhi', amount: 1240, deliveredAt: '2026-06-06 14:20', cashStatus: 'Collected' },
    { id: 'ORD-7828', deliveryManId: 2, destination: '56 Market Road, Mumbai', amount: 890, deliveredAt: '2026-06-06 13:45', cashStatus: 'Collected' },
    { id: 'ORD-7827', deliveryManId: 3, destination: '34 Lake View, Bangalore', amount: 2100, deliveredAt: '2026-06-06 12:30', cashStatus: 'Pending Collection' },
    { id: 'ORD-7826', deliveryManId: 1, destination: '78 Green Ave, Chennai', amount: 670, deliveredAt: '2026-06-05 17:00', cashStatus: 'Collected' },
    { id: 'ORD-7825', deliveryManId: 2, destination: '90 Ring Road, Kolkata', amount: 1850, deliveredAt: '2026-06-05 16:15', cashStatus: 'Collected' }
];

function saveDeliveryCashData() {
    localStorage.setItem('admin_delivery_deposits', JSON.stringify(deliveryCashDeposits));
    localStorage.setItem('admin_finished_deliveries', JSON.stringify(finishedDeliveries));
}

function getDeliveryManCashCollected(dmId) {
    var fromOngoing = ongoingDeliveryOrders.filter(function (o) { return o.deliveryManId === dmId && o.cashStatus === 'Collected'; }).reduce(function (s, o) { return s + (o.amount || 0); }, 0);
    var fromFinished = finishedDeliveries.filter(function (f) { return f.deliveryManId === dmId && f.cashStatus === 'Collected'; }).reduce(function (s, f) { return s + (f.amount || 0); }, 0);
    return fromOngoing + fromFinished;
}

function getDeliveryManCashDeposited(dmId) {
    return deliveryCashDeposits.filter(function (d) { return d.deliveryManId === dmId && d.status === 'Verified'; }).reduce(function (s, d) { return s + d.amount; }, 0);
}

function getDeliveryManCashPending(dmId) {
    return getDeliveryManCashCollected(dmId) - getDeliveryManCashDeposited(dmId);
}

function getDeliveryCashTotal() {
    return deliveryMenData.reduce(function (s, dm) { return s + getDeliveryManCashCollected(dm.id); }, 0);
}

function getDepositTotal(status) {
    return deliveryCashDeposits.filter(function (d) { return !status || d.status === status; }).reduce(function (s, d) { return s + d.amount; }, 0);
}

var wholesalerReportData = [
    { name: 'City Mart Wholesale', orders: 15, items: 180, paid: 45000, balance: 5400 },
    { name: 'Global Traders', orders: 12, items: 145, paid: 32000, balance: 0 },
    { name: 'Metro Distributors', orders: 20, items: 230, paid: 58000, balance: 3200 },
    { name: 'Star Enterprises', orders: 8, items: 95, paid: 21000, balance: 1200 },
    { name: 'Royal Wholesale', orders: 18, items: 200, paid: 51000, balance: 4100 },
    { name: 'Prime Suppliers', orders: 10, items: 120, paid: 28000, balance: 1800 },
    { name: 'United Traders', orders: 14, items: 160, paid: 39000, balance: 2600 },
    { name: 'Bright Wholesale', orders: 6, items: 70, paid: 15000, balance: 900 },
    { name: 'Pacific Distributors', orders: 22, items: 260, paid: 62000, balance: 4800 },
    { name: 'Summit Enterprises', orders: 9, items: 110, paid: 24000, balance: 1500 },
    { name: 'Crown Wholesale Mart', orders: 16, items: 190, paid: 48000, balance: 3600 },
    { name: 'Elite Traders', orders: 11, items: 135, paid: 30000, balance: 2100 }
];
var salesPagination = { current: 1, perPage: 5 };
var wsReportPagination = { current: 1, perPage: 5 };

function getDeliveryManName(id) {
    var d = deliveryMenData.find(function (x) { return x.id === id; });
    return d ? d.name : 'Unknown';
}

function renderReportStats() {
    var cards = document.getElementById('reportStatsCards');
    if (!cards) return;
    var totalRevenue = salesReportData.reduce(function (s, r) { return s + r.revenue; }, 0);
    var totalOrders = salesReportData.reduce(function (s, r) { return s + r.orders; }, 0);
    var activeDeliveries = ongoingDeliveryOrders.filter(function (o) { return o.status !== 'Delivered'; }).length;
    var wsCount = wholesalerReportData.length;
    cards.innerHTML = '<div class="row g-3 mb-3">' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-primary bg-opacity-10 p-2 me-2"><i class="bi bi-cash-coin text-primary fs-5"></i></div><div><small class="text-secondary d-block">Total Revenue</small><span class="fw-bold fs-5">\u09F3' + totalRevenue.toLocaleString() + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-success bg-opacity-10 p-2 me-2"><i class="bi bi-cart-check text-success fs-5"></i></div><div><small class="text-secondary d-block">Total Orders</small><span class="fw-bold fs-5">' + totalOrders + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-warning bg-opacity-10 p-2 me-2"><i class="bi bi-truck text-warning fs-5"></i></div><div><small class="text-secondary d-block">Active Deliveries</small><span class="fw-bold fs-5">' + activeDeliveries + '</span></div></div></div></div></div>' +
        '<div class="col-md-3 col-6"><div class="card border-0 shadow-sm rounded-2 bg-white"><div class="card-body p-3"><div class="d-flex align-items-center"><div class="rounded-3 bg-info bg-opacity-10 p-2 me-2"><i class="bi bi-shop text-info fs-5"></i></div><div><small class="text-secondary d-block">Wholesalers</small><span class="fw-bold fs-5">' + wsCount + '</span></div></div></div></div></div></div>';
}

function renderSalesReport() {
    var tbody = document.getElementById('salesReportBody');
    if (!tbody) return;
    var start = (salesPagination.current - 1) * salesPagination.perPage;
    var pageItems = salesReportData.slice(start, start + salesPagination.perPage);
    tbody.innerHTML = '';
    pageItems.forEach(function (r) {
        tbody.innerHTML += '<tr>' +
            '<td class="ps-4">' + r.date + '</td>' +
            '<td>' + r.orders + '</td>' +
            '<td>' + r.wholesalers + ' unique</td>' +
            '<td><span class="badge bg-success-subtle text-success">' + r.paid + ' Paid</span> <span class="badge bg-danger-subtle text-danger">' + r.unpaid + ' Unpaid</span></td>' +
            '<td class="text-end pe-4 fw-bold">\u09F3' + r.revenue.toLocaleString() + '</td></tr>';
    });
    renderReportStats();
    // Pagination
    var totalPages = Math.ceil(salesReportData.length / salesPagination.perPage) || 1;
    var pg = document.getElementById('salesPagination');
    if (pg) {
        pg.innerHTML = '';
        var prevDisabled = salesPagination.current <= 1 ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + prevDisabled + '"><a class="page-link" href="#" data-spage="' + (salesPagination.current - 1) + '">Prev</a></li>';
        for (var i = 1; i <= totalPages; i++) {
            pg.innerHTML += '<li class="page-item' + (i === salesPagination.current ? ' active' : '') + '"><a class="page-link" href="#" data-spage="' + i + '">' + i + '</a></li>';
        }
        var nextDisabled = salesPagination.current >= totalPages ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + nextDisabled + '"><a class="page-link" href="#" data-spage="' + (salesPagination.current + 1) + '">Next</a></li>';
    }
}

function renderOngoingDeliveriesReport() {
    var tbody = document.getElementById('ongoingDeliveriesBody');
    if (!tbody) return;
    var badge = document.getElementById('activeDeliveriesBadge');
    if (badge) badge.textContent = ongoingDeliveryOrders.filter(function (o) { return o.status !== 'Delivered'; }).length + ' Active';
    tbody.innerHTML = '';
    ongoingDeliveryOrders.forEach(function (o) {
        var statusClass = o.status === 'Delivered' ? 'bg-success-subtle text-success' : o.status === 'Picked Up' ? 'bg-warning-subtle text-warning' : 'bg-primary-subtle text-primary';
        var cashClass = o.cashStatus === 'Collected' ? 'text-success' : 'text-warning';
        tbody.innerHTML += '<tr>' +
            '<td class="ps-3">#' + o.id + '</td>' +
            '<td>' + getDeliveryManName(o.deliveryManId) + '</td>' +
            '<td>' + o.destination + '</td>' +
            '<td><span class="badge ' + statusClass + ' status-badge">' + o.status + '</span></td>' +
            '<td class="text-end pe-3 ' + cashClass + '"><i class="bi bi-' + (o.cashStatus === 'Collected' ? 'check-circle' : 'clock') + ' me-1"></i>' + o.cashStatus + '</td></tr>';
    });
}

function renderCashLogReport() {
    var tbody = document.getElementById('cashLogBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    var totalCollected = 0;
    cashLogData.forEach(function (c) {
        totalCollected += c.collected;
        tbody.innerHTML += '<tr>' +
            '<td class="ps-3">' + getDeliveryManName(c.deliveryManId) + '</td>' +
            '<td class="text-success">\u09F3' + c.collected.toLocaleString() + '</td>' +
            '<td class="text-end pe-3 text-danger">\u09F3' + c.pending.toLocaleString() + '</td></tr>';
    });
    tbody.innerHTML += '<tr class="table-light fw-bold"><td class="ps-3">Total Collected</td><td class="text-success">\u09F3' + totalCollected.toLocaleString() + '</td><td class="text-end pe-3"></td></tr>';
}

function renderWholesalerReport() {
    var tbody = document.getElementById('wholesalerReportBody');
    if (!tbody) return;
    var start = (wsReportPagination.current - 1) * wsReportPagination.perPage;
    var pageItems = wholesalerReportData.slice(start, start + wsReportPagination.perPage);
    tbody.innerHTML = '';
    pageItems.forEach(function (w) {
        tbody.innerHTML += '<tr>' +
            '<td class="ps-4 fw-bold">' + w.name + '</td>' +
            '<td>' + w.orders + '</td>' +
            '<td>' + w.items + '</td>' +
            '<td class="text-success">\u09F3' + w.paid.toLocaleString() + '</td>' +
            '<td class="text-end pe-4 ' + (w.balance > 0 ? 'text-danger' : 'text-success') + '">' + (w.balance > 0 ? '\u09F3' + w.balance.toLocaleString() : '\u09F30') + '</td></tr>';
    });
    // Pagination
    var totalPages = Math.ceil(wholesalerReportData.length / wsReportPagination.perPage) || 1;
    var pg = document.getElementById('wsReportPagination');
    if (pg) {
        pg.innerHTML = '';
        var prevDisabled = wsReportPagination.current <= 1 ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + prevDisabled + '"><a class="page-link" href="#" data-wpage="' + (wsReportPagination.current - 1) + '">Prev</a></li>';
        for (var i = 1; i <= totalPages; i++) {
            pg.innerHTML += '<li class="page-item' + (i === wsReportPagination.current ? ' active' : '') + '"><a class="page-link" href="#" data-wpage="' + i + '">' + i + '</a></li>';
        }
        var nextDisabled = wsReportPagination.current >= totalPages ? ' disabled' : '';
        pg.innerHTML += '<li class="page-item' + nextDisabled + '"><a class="page-link" href="#" data-wpage="' + (wsReportPagination.current + 1) + '">Next</a></li>';
    }
}

function showToast(msg, type) {
    var container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'position-fixed bottom-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
    var id = 'toast-' + Date.now();
    var bg = type === 'error' ? 'text-bg-danger' : 'text-bg-success';
    var icon = type === 'error' ? 'bi-exclamation-circle-fill' : 'bi-check-circle-fill';
    container.insertAdjacentHTML('beforeend',
        '<div id="' + id + '" class="toast show align-items-center ' + bg + ' border-0" role="alert">' +
        '<div class="d-flex"><div class="toast-body fw-semibold"><i class="bi ' + icon + ' me-2"></i>' + msg + '</div>' +
        '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>'
    );
    setTimeout(function () {
        var el = document.getElementById(id);
        if (el) el.remove();
    }, 4000);
}


/* ===== assets/js/wholesaler.js ===== */
var products = [
    { id: 1, name: "Miniket Rice", brand: "Bashundhara", category: "grains-pulses", unit: "50kg Bag", price: 2450, originalPrice: 2800, discount: 12, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop", description: "Long-grain Miniket rice, double-polished. A staple for everyday meals across Bangladesh.", rating: 4.5, reviews: 500, stock: "In Stock", sku: "PR-001", minQty: 1, variations: [{ label: "25kg Bag", price: 1250 }, { label: "50kg Bag", price: 2450 }, { label: "100kg Bag", price: 4800 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 2450 }, { minQty: 5, maxQty: 19, price: 2400 }, { minQty: 20, maxQty: "Unlimited", price: 2350 }] },
    { id: 2, name: "Soybean Oil", brand: "Fresh", category: "oil-fats", unit: "5L Can", price: 850, originalPrice: 950, discount: 0, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop", description: "Refined soybean oil fortified with Vitamin A. Suitable for daily cooking.", rating: 4.2, reviews: 1200, stock: "In Stock", sku: "OIL-002", minQty: 5, variations: [{ label: "1L Bottle", price: 190 }, { label: "2L Bottle", price: 370 }, { label: "5L Can", price: 850 }], pricingTiers: [{ minQty: 1, maxQty: 11, price: 850 }, { minQty: 12, maxQty: "Unlimited", price: 830 }] },
    { id: 3, name: "Masoor Dal", brand: "ACI Pure", category: "grains-pulses", unit: "10kg Pack", price: 1100, originalPrice: 1250, discount: 12, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop", description: "Red lentils (Masoor Dal), sorted and cleaned. Cooks quickly, rich in protein.", rating: 4.7, reviews: 800, stock: "In Stock", sku: "DAL-003", minQty: 2, variations: [{ label: "1kg Pack", price: 120 }, { label: "5kg Pack", price: 570 }, { label: "10kg Pack", price: 1100 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 1100 }, { minQty: 5, maxQty: "Unlimited", price: 1050 }] },
    { id: 4, name: "Iodized Salt", brand: "Molla Salt", category: "grains-pulses", unit: "1kg Pack", price: 35, originalPrice: 40, discount: 0, image: "https://images.unsplash.com/photo-1626197031507-6f5f696d6f4c?w=400&h=400&fit=crop", description: "Vacuum-evaporated iodized salt. Free-flowing, fine grain.", rating: 4.3, reviews: 5000, stock: "In Stock", sku: "SALT-004", minQty: 10, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 35 }] },
    { id: 5, name: "Basmati Rice", brand: "Bashundhara", category: "grains-pulses", unit: "25kg Bag", price: 3200, originalPrice: 3600, discount: 11, image: "https://images.unsplash.com/photo-1558211583-d37f0b240a4c?w=400&h=400&fit=crop", description: "Long-grain basmati rice with aromatic flavor. Grown in select regions.", rating: 4.6, reviews: 450, stock: "In Stock", sku: "PR-005", minQty: 1, variations: [{ label: "5kg Bag", price: 700 }, { label: "25kg Bag", price: 3200 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 3200 }, { minQty: 5, maxQty: "Unlimited", price: 3100 }] },
    { id: 6, name: "Mustard Oil", brand: "Fresh", category: "oil-fats", unit: "2L Bottle", price: 420, originalPrice: 500, discount: 16, image: "https://images.unsplash.com/photo-1614313913007-5a22b78bd3c0?w=400&h=400&fit=crop", description: "Cold-pressed mustard oil. Strong aroma, widely used in Bengali cuisine.", rating: 4.4, reviews: 320, stock: "In Stock", sku: "OIL-006", minQty: 3, variations: [{ label: "500ml Bottle", price: 120 }, { label: "1L Bottle", price: 230 }, { label: "2L Bottle", price: 420 }], pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 420 }] },
    { id: 7, name: "Chickpea Dal", brand: "ACI Pure", category: "grains-pulses", unit: "10kg Pack", price: 1350, originalPrice: 1500, discount: 10, image: "https://images.unsplash.com/photo-1515543904379-3d0afe8a3086?w=400&h=400&fit=crop", description: "Split chickpea dal (Cholar Dal), cleaned and graded. Protein-rich.", rating: 4.5, reviews: 650, stock: "In Stock", sku: "DAL-007", minQty: 2, variations: [{ label: "1kg Pack", price: 150 }, { label: "5kg Pack", price: 700 }, { label: "10kg Pack", price: 1350 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 1350 }, { minQty: 5, maxQty: "Unlimited", price: 1300 }] },
    { id: 8, name: "Black Cumin", brand: "Radhuni", category: "spices-herbs", unit: "500g Pack", price: 280, originalPrice: 350, discount: 20, image: "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?w=400&h=400&fit=crop", description: "Whole black cumin seeds (Kalo Jeera). Adds depth to curries and rice dishes.", rating: 4.8, reviews: 280, stock: "In Stock", sku: "SPICE-008", minQty: 5, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 280 }] },
    { id: 9, name: "Coconut Oil", brand: "Fresh", category: "oil-fats", unit: "1L Bottle", price: 650, originalPrice: 750, discount: 13, image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop", description: "Virgin coconut oil. Extracted from fresh coconuts, multi-purpose use.", rating: 4.7, reviews: 890, stock: "In Stock", sku: "OIL-009", minQty: 2, variations: [{ label: "500ml Bottle", price: 340 }, { label: "1L Bottle", price: 650 }], pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 650 }] },
    { id: 10, name: "Turmeric Powder", brand: "Radhuni", category: "spices-herbs", unit: "500g Pack", price: 220, originalPrice: 280, discount: 21, image: "https://images.unsplash.com/photo-1590930296682-9045ea08c1b7?w=400&h=400&fit=crop", description: "Ground turmeric powder. Adds color and flavor to everyday cooking.", rating: 4.6, reviews: 420, stock: "In Stock", sku: "SPICE-010", minQty: 5, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 220 }] },
    { id: 11, name: "Moong Dal", brand: "ACI Pure", category: "grains-pulses", unit: "10kg Pack", price: 1200, originalPrice: 1400, discount: 14, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop", description: "Split moong dal (yellow lentils). Washed and graded. Easy to digest.", rating: 4.5, reviews: 560, stock: "In Stock", sku: "DAL-011", minQty: 2, variations: [{ label: "1kg Pack", price: 130 }, { label: "5kg Pack", price: 620 }, { label: "10kg Pack", price: 1200 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 1200 }, { minQty: 5, maxQty: "Unlimited", price: 1150 }] },
    { id: 12, name: "Coriander Powder", brand: "Radhuni", category: "spices-herbs", unit: "500g Pack", price: 180, originalPrice: 240, discount: 25, image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400&h=400&fit=crop", description: "Ground coriander powder. Made from selected coriander seeds.", rating: 4.4, reviews: 380, stock: "In Stock", sku: "SPICE-012", minQty: 5, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 180 }] },
    { id: 13, name: "Jasmine Rice", brand: "Bashundhara", category: "grains-pulses", unit: "20kg Bag", price: 1800, originalPrice: 2000, discount: 10, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop", description: "Fragrant jasmine rice. Soft texture, aromatic. Grown in paddy fields.", rating: 4.3, reviews: 340, stock: "In Stock", sku: "PR-013", minQty: 1, variations: [{ label: "5kg Bag", price: 500 }, { label: "20kg Bag", price: 1800 }], pricingTiers: [{ minQty: 1, maxQty: 4, price: 1800 }, { minQty: 5, maxQty: "Unlimited", price: 1750 }] },
    { id: 14, name: "Sunflower Oil", brand: "Fresh", category: "oil-fats", unit: "5L Can", price: 920, originalPrice: 1100, discount: 16, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop", description: "Refined sunflower oil. Light taste, high smoke point for deep frying.", rating: 4.5, reviews: 670, stock: "In Stock", sku: "OIL-014", minQty: 4, variations: [{ label: "1L Bottle", price: 200 }, { label: "5L Can", price: 920 }], pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 920 }] },
    { id: 15, name: "Linseed", brand: "ACI Pure", category: "spices-herbs", unit: "500g Pack", price: 320, originalPrice: 400, discount: 20, image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=400&fit=crop", description: "Whole linseed (Tishi). Used in traditional dishes and preparations.", rating: 4.6, reviews: 290, stock: "In Stock", sku: "SEED-015", minQty: 3, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 320 }] },
    { id: 16, name: "Chili Powder", brand: "Radhuni", category: "spices-herbs", unit: "500g Pack", price: 240, originalPrice: 320, discount: 25, image: "https://images.unsplash.com/photo-1590930296682-9045ea08c1b7?w=400&h=400&fit=crop", description: "Ground red chili powder. Medium heat level for daily cooking.", rating: 4.7, reviews: 510, stock: "In Stock", sku: "SPICE-016", minQty: 5, variations: null, pricingTiers: [{ minQty: 1, maxQty: "Unlimited", price: 240 }] }
];

var currentPage = 1;
var itemsPerPage = 4;
var searchQuery = '';
var catMap = { cat1: "grains-pulses", cat2: "oil-fats", cat3: "spices-herbs" };
var brandMap = { br1: "Bashundhara", br2: "Fresh", br3: "ACI Pure", br4: "Radhuni", br5: "Molla Salt" };
var cartItems = [];

function loadCart() {
    try { cartItems = JSON.parse(localStorage.getItem('ws_cart')) || []; } catch (e) { cartItems = []; }
}

function saveCart() {
    localStorage.setItem('ws_cart', JSON.stringify(cartItems));
}

function addToCart(id, name, variation, price, qty, image) {
    var key = variation ? id + '-' + variation : String(id);
    var existing = null;
    for (var i = 0; i < cartItems.length; i++) {
        var itemKey = cartItems[i].variation ? cartItems[i].productId + '-' + cartItems[i].variation : String(cartItems[i].productId);
        if (itemKey === key) { existing = cartItems[i]; break; }
    }
    if (existing) {
        existing.quantity += qty;
    } else {
        cartItems.push({ productId: id, name: name, variation: variation || '', price: price, quantity: qty, image: image });
    }
    saveCart();
    updateCartBadge();
    renderSidebarCart();
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    saveCart();
    updateCartBadge();
    renderSidebarCart();
}

function updateSidebarQty(index, delta) {
    if (index < 0 || index >= cartItems.length) return;
    var newQty = cartItems[index].quantity + delta;
    if (newQty < 1) { removeFromCart(index); return; }
    cartItems[index].quantity = newQty;
    saveCart();
    updateCartBadge();
    renderSidebarCart();
}

function updateCartBadge() {
    var count = 0;
    for (var i = 0; i < cartItems.length; i++) count += cartItems[i].quantity;
    var badges = document.querySelectorAll('.navbar .badge.rounded-pill');
    for (var j = 0; j < badges.length; j++) badges[j].textContent = count;
}

function renderSidebarCart() {
    var container = document.getElementById('sidebarCartItems');
    if (!container) return;
    var footer = document.querySelector('.sidebar-cart-footer');
    if (cartItems.length === 0) {
        container.innerHTML = '<div class="sidebar-cart-empty"><i class="bi bi-cart3 fs-1 text-muted"></i><p class="text-muted mt-2 mb-0">Your cart is empty</p><a href="catalog.html" class="btn btn-sm btn-outline-primary mt-3">Start Shopping</a></div>';
        if (footer) footer.style.display = 'none';
        return;
    }
    if (footer) footer.style.display = 'block';
    var html = '';
    var total = 0;
    for (var i = 0; i < cartItems.length; i++) {
        var item = cartItems[i];
        var itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += '<div class="sidebar-cart-item">' +
            '<img src="' + item.image + '" class="sidebar-cart-img" alt="' + item.name + '">' +
            '<div class="sidebar-cart-item-info">' +
                '<div class="sidebar-cart-item-name">' + item.name + (item.variation ? '<br><span class="text-muted small">' + item.variation + '</span>' : '') + '</div>' +
                '<div class="sidebar-cart-item-price">\u09F3' + item.price.toLocaleString() + '</div>' +
            '</div>' +
            '<div class="sidebar-cart-qty">' +
                '<button class="sidebar-qty-btn" data-index="' + i + '" data-delta="-1">\u2212</button>' +
                '<span>' + item.quantity + '</span>' +
                '<button class="sidebar-qty-btn" data-index="' + i + '" data-delta="1">+</button>' +
            '</div>' +
            '<button class="sidebar-cart-remove" data-index="' + i + '"><i class="bi bi-x-lg"></i></button>' +
        '</div>';
    }
    container.innerHTML = html;
    var totalEl = document.getElementById('sidebarCartTotal');
    if (totalEl) totalEl.textContent = '\u09F3' + total.toLocaleString();
}

function getActiveFilters() {
    var filters = [];
    Object.keys(catMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.checked) filters.push({ type: 'category', value: catMap[id], label: el.nextElementSibling.textContent.trim() });
    });
    Object.keys(brandMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.checked) filters.push({ type: 'brand', value: el.nextElementSibling.textContent.trim(), label: el.nextElementSibling.textContent.trim() });
    });
    var minEl = document.getElementById('priceMin');
    var maxEl = document.getElementById('priceMax');
    var minV = minEl ? parseFloat(minEl.value) : 0;
    var maxV = maxEl ? parseFloat(maxEl.value) : 5000;
    if (minV > 0 || maxV < 5000) {
        filters.push({ type: 'price', value: minV + '-' + maxV, label: '\u09F3' + (minV || 0) + ' - \u09F3' + (maxV || 5000) });
    }
    var stock1 = document.getElementById('stock1');
    var stock2 = document.getElementById('stock2');
    if (stock1 && stock1.checked && !stock2.checked) filters.push({ type: 'stock', value: 'In Stock', label: 'In Stock' });
    if (stock2 && stock2.checked && !stock1.checked) filters.push({ type: 'stock', value: 'Low Stock', label: 'Low Stock' });
    if (stock1 && stock2 && stock1.checked && stock2.checked) filters.push({ type: 'stock', value: 'all', label: 'All Stock' });
    return filters;
}

function renderActiveFilters() {
    var container = document.getElementById('activeFilters');
    if (!container) return;
    var filters = getActiveFilters();
    if (filters.length === 0 && !searchQuery) { container.innerHTML = ''; return; }
    var html = '<div class="d-flex flex-wrap gap-2 align-items-center"><span class="text-muted small">Filters:</span>';
    if (searchQuery) {
        html += '<span class="filter-chip">Search: "' + searchQuery + '" <button onclick="clearSearch()" class="filter-chip-remove">&times;</button></span>';
    }
    filters.forEach(function (f, i) {
        var label = f.type === 'category' ? 'Cat: ' : f.type === 'brand' ? '' : f.type === 'price' ? 'Price: ' : '';
        html += '<span class="filter-chip">' + label + f.label + ' <button onclick="removeFilter(' + i + ')" class="filter-chip-remove">&times;</button></span>';
    });
    html += '<button class="btn btn-sm btn-outline-secondary border-0 text-muted p-0 ms-2" onclick="clearAllFilters()"><i class="bi bi-x-circle me-1"></i>Clear all</button>';
    html += '</div>';
    container.innerHTML = html;
}

function removeFilter(index) {
    var filters = getActiveFilters();
    if (index >= filters.length) return;
    var f = filters[index];
    if (f.type === 'category') {
        var id = Object.keys(catMap).find(function(k) { return catMap[k] === f.value; });
        if (id) { var el = document.getElementById(id); if (el) el.checked = false; }
    } else if (f.type === 'brand') {
        var id2 = Object.keys(brandMap).find(function(k) { return brandMap[k] === f.value; });
        if (id2) { var el2 = document.getElementById(id2); if (el2) el2.checked = false; }
    } else if (f.type === 'price') {
        document.getElementById('priceMin').value = 0;
        document.getElementById('priceMax').value = 5000;
    } else if (f.type === 'stock') {
        document.getElementById('stock1').checked = false;
        document.getElementById('stock2').checked = false;
    }
    currentPage = 1;
    displayProducts();
}

function clearAllFilters() {
    var filterIds = ['cat1', 'cat2', 'cat3', 'br1', 'br2', 'br3', 'br4', 'br5', 'stock1', 'stock2'];
    filterIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.checked = false;
    });
    document.getElementById('priceMin').value = 0;
    document.getElementById('priceMax').value = 5000;
    document.getElementById('searchInput').value = '';
    searchQuery = '';
    currentPage = 1;
    displayProducts();
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    searchQuery = '';
    currentPage = 1;
    displayProducts();
}

function getCatalogFilteredProducts() {
    var list = products.slice();

    if (searchQuery) {
        var q = searchQuery.toLowerCase();
        list = list.filter(function (p) {
            return p.name.toLowerCase().indexOf(q) > -1 ||
                p.brand.toLowerCase().indexOf(q) > -1 ||
                p.category.toLowerCase().indexOf(q) > -1;
        });
    }

    var activeCats = [];
    Object.keys(catMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.checked) activeCats.push(catMap[id]);
    });
    if (activeCats.length > 0) {
        list = list.filter(function (p) { return activeCats.indexOf(p.category) > -1; });
    }

    var activeBrands = [];
    Object.keys(brandMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.checked) activeBrands.push(brandMap[id]);
    });
    if (activeBrands.length > 0) {
        list = list.filter(function (p) { return activeBrands.indexOf(p.brand) > -1; });
    }

    var minPriceEl = document.getElementById('priceMin');
    var maxPriceEl = document.getElementById('priceMax');
    var minPrice = minPriceEl ? parseFloat(minPriceEl.value) : 0;
    var maxPrice = maxPriceEl ? parseFloat(maxPriceEl.value) : Infinity;
    if (!isNaN(minPrice) && minPrice > 0) list = list.filter(function (p) { return p.price >= minPrice; });
    if (!isNaN(maxPrice) && maxPrice < Infinity) list = list.filter(function (p) { return p.price <= maxPrice; });

    var stock1 = document.getElementById('stock1');
    var stock2 = document.getElementById('stock2');
    var hasStockFilter = (stock1 && stock1.checked) || (stock2 && stock2.checked);
    if (hasStockFilter) {
        var showInStock = stock1 && stock1.checked;
        var showLowStock = stock2 && stock2.checked;
        list = list.filter(function (p) {
            var isLow = p.stock.indexOf('Low') > -1;
            if (showInStock && !isLow) return true;
            if (showLowStock && isLow) return true;
            return false;
        });
    }

    var sort = document.getElementById('sortSelect');
    if (sort) {
        switch (sort.value) {
            case 'price-low': list.sort(function (a, b) { return a.price - b.price; }); break;
            case 'price-high': list.sort(function (a, b) { return b.price - a.price; }); break;
            case 'popular': list.sort(function (a, b) { return b.reviews - a.reviews; }); break;
            default: list.sort(function (a, b) { return a.id - b.id; });
        }
    }

    return list;
}

function getItemsPerPage() {
    if (window.innerWidth >= 1200) return 4;
    if (window.innerWidth >= 769) return 3;
    if (window.innerWidth >= 577) return 4;
    return 2;
}

function displayProducts() {
    renderActiveFilters();
    var perPage = getItemsPerPage();
    var filtered = getCatalogFilteredProducts();
    var totalProducts = filtered.length;
    var start = (currentPage - 1) * perPage;
    var end = start + perPage;
    var pageProducts = filtered.slice(start, end);
    var totalPages = Math.ceil(filtered.length / perPage);
    if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
        start = (currentPage - 1) * perPage;
        end = start + perPage;
        pageProducts = filtered.slice(start, end);
    }
    var grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    var countEl = document.getElementById('resultsCount');
    if (countEl) {
        var showing = totalProducts > 0 ? (start + 1) + '-' + Math.min(end, totalProducts) : '0';
        countEl.textContent = 'Showing ' + showing + ' of ' + totalProducts + ' products';
    }
    if (totalProducts === 0) {
        grid.innerHTML = '<div class="text-center py-5 col-12"><i class="bi bi-search display-3 text-muted"></i><h5 class="mt-3 text-muted">No products found</h5><p class="text-muted small">Try adjusting your filters or search terms</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="clearAllFilters()"><i class="bi bi-x-circle me-1"></i>Clear Filters</button></div>';
        displayPagination(0);
        return;
    }
    pageProducts.forEach(function (p) {
        var stars = "\u2605".repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? "\u2605" : "") + "\u2606".repeat(5 - Math.ceil(p.rating));
        var badge = p.id >= 14 ? '<span class="product-badge">New</span>' : '';
        var badge2 = p.id === 8 || p.id === 16 ? '<span class="product-badge badge-seller">Best Seller</span>' : '';
        var discountBadge = p.discount > 0 ? '<span class="product-discount">' + p.discount + '% OFF</span>' : '';
        var card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-product-id', p.id);
        card.innerHTML =
            '<div class="product-image">' +
                '<img src="' + p.image + '" alt="' + p.name + '">' +
                badge + badge2 + discountBadge +
                '<button class="wishlist-btn' + (isInWishlist(p.id) ? ' liked' : '') + '" data-product-id="' + p.id + '"><i class="bi bi-heart' + (isInWishlist(p.id) ? '-fill' : '') + '"></i></button>' +
            '</div>' +
            '<div class="product-info">' +
                '<span class="product-brand">' + p.brand + '</span>' +
                '<div class="product-name">' + p.name + '</div>' +
                '<div class="product-rating"><span class="stars">' + stars + '</span><span class="count">(' + p.reviews + ')</span></div>' +
                '<div class="product-price">\u09F3' + p.price.toLocaleString() +
                    (p.originalPrice > p.price ? '<del class="product-price-original">\u09F3' + p.originalPrice.toLocaleString() + '</del>' : '') +
                '</div>' +
                '<div class="product-stock"><span class="stock-dot"></span> ' + p.stock + '</div>' +
                '<div class="product-actions">' +
                    '<button class="btn-quick-view" data-id="' + p.id + '"><i class="bi bi-eye me-1"></i> Quick View</button>' +
                    '<button class="btn-add" data-product-id="' + p.id + '"><i class="bi bi-cart-plus me-1"></i> Add</button>' +
                '</div>' +
            '</div>';
        grid.appendChild(card);
    });
    displayPagination(totalPages);
}

function displayPagination(totalPages) {
    var container = document.getElementById('paginationContainer');
    container.innerHTML = '';
    var prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '\u2190 Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = function () { if (currentPage > 1) { currentPage--; displayProducts(); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
    container.appendChild(prevBtn);
    for (var i = 1; i <= totalPages; i++) {
        (function (page) {
            var btn = document.createElement('button');
            btn.className = 'page-btn' + (page === currentPage ? ' active' : '');
            btn.textContent = page;
            btn.onclick = function () { currentPage = page; displayProducts(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
            container.appendChild(btn);
        })(i);
    }
    var nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next \u2192';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = function () { if (currentPage < totalPages) { currentPage++; displayProducts(); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
    container.appendChild(nextBtn);
}

function quickAddToCart(id) {
    var product = products.find(function (p) { return p.id === id; });
    if (!product) return;
    if (product.variations && product.variations.length > 0) {
        window.location.href = 'product-details.html?id=' + id;
        return;
    }
    addToCart(product.id, product.name, '', product.price, 1, product.image);
    showToast('1 x ' + product.name + ' added to cart!');
    var offcanvasEl = document.getElementById('cartOffcanvas');
    if (offcanvasEl) { var off = new bootstrap.Offcanvas(offcanvasEl); off.show(); }
}

/* ===== Recently Viewed ===== */
function getRecentlyViewed() {
    try { return JSON.parse(localStorage.getItem('ws_recent')) || []; } catch (e) { return []; }
}

function saveRecentlyViewed(list) {
    localStorage.setItem('ws_recent', JSON.stringify(list.slice(0, 8)));
}

function trackRecentlyViewed(id) {
    var list = getRecentlyViewed();
    var idx = list.indexOf(id);
    if (idx > -1) list.splice(idx, 1);
    list.unshift(id);
    saveRecentlyViewed(list);
}

function renderRecentlyViewed() {
    var container = document.getElementById('recentlyViewedGrid');
    if (!container) return;
    var list = getRecentlyViewed();
    var section = container.parentElement;
    if (list.length === 0) { section.style.display = 'none'; return; }
    section.style.display = 'block';
    container.innerHTML = '';
    list.forEach(function (id) {
        var p = products.find(function (pr) { return pr.id === id; });
        if (p) container.appendChild(createProductCard(p));
    });
}

/* ===== Quick View Modal ===== */
function showQuickView(id) {
    var p = products.find(function (pr) { return pr.id === id; });
    if (!p) return;
    var stars = "\u2605".repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? "\u2605" : "") + "\u2606".repeat(5 - Math.ceil(p.rating));
    var hasVar = p.variations && p.variations.length > 0;
    var varHtml = '';
    if (hasVar) {
        varHtml = '<select id="qvVariation" class="form-select form-select-sm mb-2">';
        p.variations.forEach(function (v) {
            varHtml += '<option value="' + v.label + '" data-price="' + v.price + '">' + v.label + ' - \u09F3' + v.price.toLocaleString() + '</option>';
        });
        varHtml += '</select>';
    }
    var modal = document.getElementById('quickViewModal');
    if (!modal) return;
    modal.querySelector('.qv-image').src = p.image;
    modal.querySelector('.qv-title').textContent = p.name + ' (' + p.unit + ')';
    modal.querySelector('.qv-brand').textContent = p.brand + ' | SKU: ' + p.sku;
    modal.querySelector('.qv-rating').innerHTML = stars + ' <span class="text-muted small">(' + p.reviews + ' reviews)</span>';
    modal.querySelector('.qv-price').innerHTML = '\u09F3' + p.price.toLocaleString() +
        (p.originalPrice > p.price ? ' <del class="text-muted small">\u09F3' + p.originalPrice.toLocaleString() + '</del>' : '') +
        (p.discount > 0 ? ' <span class="badge bg-danger ms-2">-' + p.discount + '%</span>' : '');
    modal.querySelector('.qv-stock').innerHTML = '<span class="stock-dot"></span> ' + p.stock;
    modal.querySelector('.qv-desc').textContent = p.description;
    modal.querySelector('.qv-variations').innerHTML = varHtml;
    modal.querySelector('.qv-variations').style.display = hasVar ? 'block' : 'none';
    if (hasVar) {
        var sel = document.getElementById('qvVariation');
        if (sel) {
            sel.addEventListener('change', function () {
                var selPrice = parseFloat(this.options[this.selectedIndex].getAttribute('data-price')) || p.price;
                var priceEl = modal.querySelector('.qv-price');
                if (priceEl) {
                    priceEl.innerHTML = '\u09F3' + selPrice.toLocaleString() +
                        (p.originalPrice > selPrice ? ' <del class="text-muted small">\u09F3' + p.originalPrice.toLocaleString() + '</del>' : '') +
                        (p.discount > 0 ? ' <span class="badge bg-danger ms-2">-' + p.discount + '%</span>' : '');
                }
            });
        }
    }
    var qvQty = document.getElementById('qvQty');
    if (qvQty) qvQty.value = p.minQty;
    modal.querySelector('.qv-add-btn').setAttribute('data-id', p.id);
    qvCurrentProduct = p;
    var bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

function isInWishlist(id) {
    var wishlist = JSON.parse(localStorage.getItem('ws_wishlist') || '[]');
    return wishlist.indexOf(id) > -1;
}

var qvCurrentProduct = null;

/* ===== Search ===== */
function setupSearch() {
    var input = document.getElementById('searchInput');
    if (!input) return;
    var timer;
    input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
            searchQuery = input.value.trim();
            currentPage = 1;
            displayProducts();
        }, 300);
    });
}

function renderProductDetail(id) {
    var product = products.find(function (p) { return p.id === id; });
    if (!product) { window.location.href = 'catalog.html'; return; }
    document.title = product.name + ' - Wholesale Pro';
    document.getElementById('detailBreadcrumb').textContent = product.name;
    document.getElementById('detailTitle').textContent = product.name + ' (' + product.unit + ')';
    document.getElementById('detailBrand').textContent = product.brand;
    document.getElementById('detailSKU').textContent = product.sku;
    document.getElementById('detailMainImage').src = product.image;
    document.getElementById('detailZoomImage').src = product.image;
    var stars = "\u2605".repeat(Math.floor(product.rating)) + "\u2606".repeat(5 - Math.floor(product.rating));
    document.getElementById('detailRating').innerHTML = stars;
    document.getElementById('detailReviews').textContent = product.rating + '/5 (' + product.reviews + ' reviews)';
    document.getElementById('detailPrice').textContent = '\u09F3' + product.price.toLocaleString();
    if (product.originalPrice > product.price) {
        document.getElementById('detailOriginalPrice').textContent = '\u09F3' + product.originalPrice.toLocaleString();
        var savings = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        document.getElementById('detailSavings').textContent = 'Save ' + savings + '%';
    } else {
        document.getElementById('detailOriginalPrice').textContent = '';
        document.getElementById('detailSavings').textContent = '';
    }
    document.getElementById('detailStock').textContent = product.stock;
    document.getElementById('detailDescription').textContent = product.description;
    var pricingBody = document.getElementById('detailPricingBody');
    pricingBody.innerHTML = '';
    product.pricingTiers.forEach(function (tier) {
        var row = document.createElement('tr');
        var isBest = tier.price === Math.min.apply(null, product.pricingTiers.map(function(t){ return t.price; }));
        row.className = isBest ? 'best-tier' : '';
        row.innerHTML = '<td class="qty-col">' + tier.minQty + (tier.maxQty === "Unlimited" ? '+' : '\u2013' + tier.maxQty) + '</td><td class="price-col">\u09F3' + tier.price.toLocaleString() + '</td>';
        if (isBest) row.innerHTML += '<td class="best-badge"><span class="badge bg-success">Best</span></td>';
        pricingBody.appendChild(row);
    });
    var variationSelect = document.getElementById('variationSelect');
    var variationWrapper = document.getElementById('variationWrapper');
    if (product.variations && product.variations.length > 0) {
        variationWrapper.style.display = 'block';
        variationSelect.innerHTML = '<option value="">\u2014 Select option \u2014</option>';
        product.variations.forEach(function (v, idx) {
            var opt = document.createElement('option');
            opt.value = v.label;
            opt.textContent = v.label + ' - \u09F3' + v.price.toLocaleString();
            if (idx === 0) opt.selected = true;
            variationSelect.appendChild(opt);
        });
        variationSelect.onchange = function () {
            var selected = product.variations.find(function(v) { return v.label === variationSelect.value; });
            if (selected) {
                document.getElementById('detailPrice').textContent = '\u09F3' + selected.price.toLocaleString();
            }
        };
    } else {
        variationWrapper.style.display = 'none';
        variationSelect.innerHTML = '<option value="">Standard pack</option>';
    }
    var thumbGallery = document.getElementById('detailThumbnails');
    thumbGallery.innerHTML = '';
    var labels = ['Front', 'Side', 'Packaging', 'Details'];
    var colors = ['F5F0E1', 'E8F5E9', 'FFF3E0', 'FFEBEE'];
    for (var i = 0; i < 4; i++) {
        (function (idx) {
            var src = idx === 0 ? product.image : 'https://placehold.co/100x100/' + colors[idx] + '/333?text=' + labels[idx];
            var thumb = document.createElement('div');
            thumb.className = 'detail-thumbnail' + (idx === 0 ? ' active' : '');
            thumb.innerHTML = '<img src="' + src + '" alt="' + labels[idx] + '">';
            thumb.onclick = function () {
                document.querySelectorAll('.detail-thumbnail').forEach(function (t) { t.classList.remove('active'); });
                thumb.classList.add('active');
                document.getElementById('detailMainImage').src = thumb.querySelector('img').src;
                document.getElementById('detailZoomImage').src = thumb.querySelector('img').src;
            };
            thumbGallery.appendChild(thumb);
        })(i);
    }
    document.getElementById('qtyInput').value = product.minQty;
    window.detailProduct = product;
}

function addToCartFromDetail() {
    var product = window.detailProduct;
    if (!product) return;
    var variation = document.getElementById('variationSelect').value;
    var qty = parseInt(document.getElementById('qtyInput').value);
    var price = product.price;
    if (product.variations && product.variations.length > 0) {
        if (!variation) {
            showToast('Please select a package size', 'error');
            return;
        }
        var selected = product.variations.find(function (v) { return v.label === variation; });
        if (selected) price = selected.price;
    }
    addToCart(product.id, product.name, variation, price, qty, product.image);
    showToast(qty + ' x ' + product.name + ' added to cart!');
    var offcanvasEl = document.getElementById('cartOffcanvas');
    if (offcanvasEl) { var off = new bootstrap.Offcanvas(offcanvasEl); off.show(); }
}

function renderSimilarProducts(productId) {
    var product = products.find(function (p) { return p.id === productId; });
    if (!product) return;
    var similar = products.filter(function (p) { return p.category === product.category && p.id !== productId; }).slice(0, 4);
    var grid = document.getElementById('similarProductGrid');
    if (!grid) return;
    grid.innerHTML = '';
    grid.style.display = 'grid';
    similar.forEach(function (p) {
        var card = createProductCard(p);
        grid.appendChild(card);
    });
}

function createProductCard(p) {
    var stars = "\u2605".repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? "\u2605" : "") + "\u2606".repeat(5 - Math.ceil(p.rating));
    var badge = p.id >= 14 ? '<span class="product-badge">New</span>' : '';
    var discountBadge = p.discount > 0 ? '<span class="product-discount">' + p.discount + '% OFF</span>' : '';
    var card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', p.id);
    card.innerHTML =
        '<div class="product-image">' +
            '<img src="' + p.image + '" alt="' + p.name + '">' +
            badge + discountBadge +
        '</div>' +
        '<div class="product-info">' +
            '<span class="product-brand">' + p.brand + '</span>' +
            '<div class="product-name">' + p.name + '</div>' +
            '<div class="product-rating"><span class="stars">' + stars + '</span><span class="count">(' + p.reviews + ')</span></div>' +
            '<div class="product-price">\u09F3' + p.price.toLocaleString() +
                (p.originalPrice > p.price ? '<del class="product-price-original">\u09F3' + p.originalPrice.toLocaleString() + '</del>' : '') +
            '</div>' +
        '</div>';
    card.addEventListener('click', function () {
        window.location.href = 'product-details.html?id=' + p.id;
    });
    return card;
}

function selectPayment(method) {
    var cards = document.querySelectorAll('.payment-method-card');
    cards.forEach(function (c) { c.classList.remove('active'); });
    var bkashFields = document.getElementById('bkash_fields');
    if (method === 'bkash') {
        document.getElementById('pay_bkash').checked = true;
        document.querySelector('#pay_bkash').closest('.payment-method-card').classList.add('active');
        if (bkashFields) bkashFields.style.display = 'block';
    } else {
        document.getElementById('pay_cod').checked = true;
        document.querySelector('#pay_cod').closest('.payment-method-card').classList.add('active');
        if (bkashFields) bkashFields.style.display = 'none';
    }
}

function viewOrderDetails(orderId) {
    document.getElementById('detailOrderID').innerText = orderId;
    if (window.detailModal) window.detailModal.show();
}

document.addEventListener('DOMContentLoaded', function () {
    loadCart();
    updateCartBadge();
    setupSearch();
    if (document.getElementById('productGrid')) {
        displayProducts();
        renderRecentlyViewed();
        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(displayProducts, 250);
        });
    }
    if (document.getElementById('sortSelect')) {
        document.getElementById('sortSelect').addEventListener('change', function () {
            currentPage = 1;
            displayProducts();
        });
    }

    var filterIds = ['cat1', 'cat2', 'cat3', 'br1', 'br2', 'br3', 'br4', 'br5', 'stock1', 'stock2'];
    filterIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
            el.addEventListener('change', function () {
                currentPage = 1;
                displayProducts();
            });
        }
    });

    var priceMin = document.getElementById('priceMin');
    var priceMax = document.getElementById('priceMax');
    if (priceMin) priceMin.addEventListener('input', function () { currentPage = 1; displayProducts(); });
    if (priceMax) priceMax.addEventListener('input', function () { currentPage = 1; displayProducts(); });

    var qtyBtns = document.querySelectorAll('.qty-btn');
    qtyBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = this.parentElement.querySelector('input');
            if (this.textContent.trim() === '+' || this.innerHTML.indexOf('+') > -1) {
                input.value = parseInt(input.value) + 1;
            } else {
                var min = parseInt(input.getAttribute('min')) || 1;
                if (parseInt(input.value) > min) {
                    input.value = parseInt(input.value) - 1;
                }
            }
        });
    });

    var productGrid = document.getElementById('productGrid');
    if (productGrid) {
        productGrid.addEventListener('click', function (e) {
            var addBtn = e.target.closest('.btn-add');
            if (addBtn) {
                var id = parseInt(addBtn.getAttribute('data-product-id'));
                if (id) quickAddToCart(id);
                return;
            }
            var qvBtn = e.target.closest('.btn-quick-view');
            if (qvBtn) {
                var id = parseInt(qvBtn.getAttribute('data-id'));
                if (id) { trackRecentlyViewed(id); showQuickView(id); }
                return;
            }
            var wishBtn = e.target.closest('.wishlist-btn');
            if (wishBtn) {
                var id = parseInt(wishBtn.getAttribute('data-product-id'));
                if (!id) return;
                var wishlist = JSON.parse(localStorage.getItem('ws_wishlist') || '[]');
                var idx = wishlist.indexOf(id);
                if (idx > -1) { wishlist.splice(idx, 1); wishBtn.classList.remove('liked'); }
                else { wishlist.push(id); wishBtn.classList.add('liked'); }
                localStorage.setItem('ws_wishlist', JSON.stringify(wishlist));
                var icon = wishBtn.querySelector('i');
                if (icon) icon.className = wishBtn.classList.contains('liked') ? 'bi bi-heart-fill' : 'bi bi-heart';
                return;
            }
            var card = e.target.closest('.product-card');
            if (card) {
                var id = parseInt(card.getAttribute('data-product-id'));
                if (id) { trackRecentlyViewed(id); window.location.href = 'product-details.html?id=' + id; }
            }
        });
    }

    var qvAddBtn = document.querySelector('.qv-add-btn');
    if (qvAddBtn) {
        qvAddBtn.addEventListener('click', function () {
            var p = qvCurrentProduct;
            if (!p) return;
            var variation = '';
            var price = p.price;
            if (p.variations && p.variations.length > 0) {
                var sel = document.getElementById('qvVariation');
                if (sel) {
                    variation = sel.value;
                    var opt = sel.options[sel.selectedIndex];
                    if (opt) price = parseFloat(opt.getAttribute('data-price')) || price;
                }
            }
            var qty = parseInt(document.getElementById('qvQty').value) || p.minQty;
            addToCart(p.id, p.name, variation, price, qty, p.image);
            showToast(qty + ' x ' + p.name + ' added to cart!');
            var offcanvasEl = document.getElementById('cartOffcanvas');
            if (offcanvasEl) { var off = new bootstrap.Offcanvas(offcanvasEl); off.show(); }
            var qvModal = document.getElementById('quickViewModal');
            if (qvModal) { var bs = bootstrap.Modal.getInstance(qvModal); if (bs) bs.hide(); }
        });
    }

    var zoomClose = document.querySelector('.zoom-close');
    if (zoomClose) zoomClose.addEventListener('click', function () {
        var zm = document.getElementById('zoomModal');
        if (zm) zm.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    var mainImageContainer = document.getElementById('detailMainImageContainer');
    if (mainImageContainer) mainImageContainer.addEventListener('click', function () {
        var zm = document.getElementById('zoomModal');
        if (zm) zm.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    /* Sidebar cart events */
    var sidebarItems = document.getElementById('sidebarCartItems');
    if (sidebarItems) {
        sidebarItems.addEventListener('click', function (e) {
            var removeBtn = e.target.closest('.sidebar-cart-remove');
            if (removeBtn) {
                var idx = parseInt(removeBtn.getAttribute('data-index'));
                if (!isNaN(idx)) removeFromCart(idx);
                return;
            }
            var qtyBtn = e.target.closest('.sidebar-qty-btn');
            if (qtyBtn) {
                var idx = parseInt(qtyBtn.getAttribute('data-index'));
                var delta = parseInt(qtyBtn.getAttribute('data-delta'));
                if (!isNaN(idx) && !isNaN(delta)) updateSidebarQty(idx, delta);
            }
        });
    }

    var paymentCards = document.querySelectorAll('.payment-method-card');
    paymentCards.forEach(function (card) {
        card.addEventListener('click', function () {
            var radio = this.querySelector('input[type="radio"]');
            if (radio) selectPayment(radio.id === 'pay_bkash' ? 'bkash' : 'cod');
        });
    });

    var detailModalEl = document.getElementById('orderDetailModal');
    if (detailModalEl) window.detailModal = new bootstrap.Modal(detailModalEl);

    var pwToggles = document.querySelectorAll('.password-toggle');
    pwToggles.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = document.getElementById(this.getAttribute('data-toggle'));
            if (input) {
                if (input.type === 'password') {
                    input.type = 'text';
                    this.innerHTML = '<i class="bi bi-eye-slash"></i>';
                } else {
                    input.type = 'password';
                    this.innerHTML = '<i class="bi bi-eye"></i>';
                }
            }
        });
    });

    if (!document.getElementById('wholesalerLogoutModal')) {
        var wHtml =
            '<div class="modal fade" id="wholesalerLogoutModal" tabindex="-1">' +
            '<div class="modal-dialog modal-dialog-centered modal-sm">' +
            '<div class="modal-content border-0 shadow">' +
            '<div class="modal-body text-center p-4">' +
            '<i class="bi bi-box-arrow-right text-danger display-5 mb-3 d-block"></i>' +
            '<h6 class="fw-bold">Ready to leave?</h6>' +
            '<p class="small text-muted mb-3">Are you sure you want to log out?</p>' +
            '<div class="d-flex gap-2 justify-content-center">' +
            '<button type="button" class="btn btn-sm btn-light" data-bs-dismiss="modal">Cancel</button>' +
            '<a href="../index.html" class="btn btn-sm btn-danger"><i class="bi bi-box-arrow-right me-1"></i>Logout</a>' +
            '</div></div></div></div></div>';
        document.body.insertAdjacentHTML('beforeend', wHtml);
    }

    var profileForm = document.getElementById('wholesalerProfileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showToast('Profile updated successfully!');
        });
    }

    var passwordForm = document.getElementById('wholesalerPasswordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function (e) {
            e.preventDefault();
            showToast('Password changed successfully!');
        });
    }

    /* Product detail page init */
    var params = new URLSearchParams(window.location.search);
    var detailId = parseInt(params.get('id'));
    if (detailId && document.getElementById('detailTitle')) {
        renderProductDetail(detailId);
        renderSimilarProducts(detailId);
    }
});


/* ===== Wholesaler Orders ===== */
var wholesalerOrders = [
    { id: 7840, date: "Oct 24, 2023", status: "Processing", payment: "Unpaid", items: [{ product: "Premium Miniket Rice (50kg)", qty: 2, price: 2450 }, { product: "Soybean Oil (5L)", qty: 5, price: 850 }, { product: "Masoor Dal (10kg)", qty: 1, price: 1100 }], address: "123 Business Ave, Downtown, City Center, Dhaka 1200" },
    { id: 7835, date: "Oct 20, 2023", status: "Delivered", payment: "Paid", items: [{ product: "Coconut Oil (1L)", qty: 3, price: 650 }, { product: "Turmeric Powder (500g)", qty: 5, price: 220 }], address: "123 Business Ave, Downtown, City Center, Dhaka 1200" },
    { id: 7830, date: "Oct 15, 2023", status: "Shipped", payment: "Paid", items: [{ product: "Basmati Rice Premium (25kg)", qty: 1, price: 3200 }, { product: "Coconut Oil (1L)", qty: 2, price: 650 }, { product: "Chickpea Dal (10kg)", qty: 3, price: 1350 }, { product: "Turmeric Powder (500g)", qty: 5, price: 220 }, { product: "Coriander Powder (500g)", qty: 3, price: 180 }], address: "123 Business Ave, Downtown, City Center, Dhaka 1200" },
    { id: 7825, date: "Oct 10, 2023", status: "Delivered", payment: "Paid", items: [{ product: "Iodized Salt (1kg)", qty: 10, price: 35 }, { product: "Sugar (50kg Pack)", qty: 1, price: 2100 }], address: "123 Business Ave, Downtown, City Center, Dhaka 1200" },
    { id: 7820, date: "Oct 5, 2023", status: "Delivered", payment: "Paid", items: [{ product: "Mustard Oil (2L)", qty: 5, price: 420 }, { product: "Soybean Oil (5L)", qty: 2, price: 850 }], address: "123 Business Ave, Downtown, City Center, Dhaka 1200" }
];

var wsOrderFilter = 'All';

function getWsOrders() {
    if (wsOrderFilter === 'All') return wholesalerOrders;
    return wholesalerOrders.filter(function (o) { return o.status === wsOrderFilter; });
}

function renderWholesalerOrders() {
    var container = document.getElementById('wsOrdersContainer');
    if (!container) return;
    var filtered = getWsOrders();
    if (filtered.length === 0) {
        container.innerHTML = '<div class="text-center py-5"><i class="bi bi-inbox display-4 text-muted"></i><h5 class="mt-3 text-muted">No orders found</h5></div>';
        return;
    }
    var html = '';
    filtered.forEach(function (o) {
        var total = 0;
        o.items.forEach(function (i) { total += i.qty * i.price; });
        var statusClass = o.status.toLowerCase().replace(/\s+/g, '');
        html += '<div class="order-row">' +
            '<div class="order-id">#ORD-' + o.id + '</div>' +
            '<div class="order-date">' + o.date + '</div>' +
            '<div class="order-items">' + o.items.length + ' Items</div>' +
            '<div class="order-total">\u09F3' + total.toLocaleString() + '</div>' +
            '<div class="order-status ' + statusClass + '">' + o.status + '</div>' +
            '<div class="order-actions">' +
                '<button class="btn-action btn-action-primary ws-view-order" data-id="' + o.id + '"><i class="bi bi-eye me-1"></i> View</button>' +
                '<a href="invoice.html?id=' + o.id + '" class="btn-action btn-action-secondary" title="Invoice"><i class="bi bi-receipt"></i></a>' +
                '<button class="btn-action btn-action-secondary ws-download-pdf" data-id="' + o.id + '" title="Download PDF"><i class="bi bi-file-earmark-pdf"></i></button>' +
            '</div>' +
        '</div>';
    });
    container.innerHTML = html;
}

function viewWholesalerOrder(id) {
    var order = wholesalerOrders.find(function (o) { return o.id === id; });
    if (!order) return;
    document.getElementById('detailOrderID').textContent = '#ORD-' + order.id;
    document.getElementById('detailStatus').textContent = order.status;
    document.getElementById('detailStatus').className = 'text-primary fw-semibold';
    document.getElementById('detailAddress').textContent = order.address;
    document.getElementById('detailPayment').textContent = 'Payment: ' + order.payment;
    var total = 0;
    var tbody = document.getElementById('wsDetailItems');
    tbody.innerHTML = '';
    order.items.forEach(function (item) {
        var itemTotal = item.qty * item.price;
        total += itemTotal;
        tbody.innerHTML += '<tr><td>' + item.product + '</td><td class="text-center">' + item.qty + '</td><td class="text-end">\u09F3' + item.price.toLocaleString() + '</td><td class="text-end">\u09F3' + itemTotal.toLocaleString() + '</td></tr>';
    });
    document.getElementById('wsDetailGrandTotal').textContent = '\u09F3' + total.toLocaleString();
    var modal = new bootstrap.Modal(document.getElementById('orderDetailModal'));
    modal.show();
}

function downloadWsInvoice(id) {
    var order = wholesalerOrders.find(function (o) { return o.id === id; });
    if (!order) return;
    var total = 0;
    order.items.forEach(function (i) { total += i.qty * i.price; });
    var itemsHtml = '';
    order.items.forEach(function (item) {
        itemsHtml += '<tr><td style="border:1px solid #ddd;padding:6px">' + item.product + '</td><td style="border:1px solid #ddd;padding:6px;text-align:center">' + item.qty + '</td><td style="border:1px solid #ddd;padding:6px;text-align:right">\u09F3' + item.price.toLocaleString() + '</td><td style="border:1px solid #ddd;padding:6px;text-align:right">\u09F3' + (item.qty * item.price).toLocaleString() + '</td></tr>';
    });
    var printWin = window.open('', '_blank');
    printWin.document.write('<!DOCTYPE html><html><head><title>Invoice #ORD-' + order.id + '</title><style>body{font-family:Arial,sans-serif;padding:30px;max-width:700px;margin:auto}h2{color:#333;border-bottom:2px solid #4f46e5;padding-bottom:10px}table{width:100%;border-collapse:collapse;margin-top:20px}th{background:#f3f4f6;border:1px solid #ddd;padding:8px;text-align:left}.total{font-weight:bold;font-size:1.1em}.footer{margin-top:30px;color:#666;font-size:0.9em;border-top:1px solid #eee;padding-top:15px}</style></head><body>');
    printWin.document.write('<h2>INVOICE</h2>');
    printWin.document.write('<p><strong>Order:</strong> #ORD-' + order.id + ' | <strong>Date:</strong> ' + order.date + '</p>');
    printWin.document.write('<p><strong>Status:</strong> ' + order.status + ' | <strong>Payment:</strong> ' + order.payment + '</p>');
    printWin.document.write('<p><strong>Shipping To:</strong> City Mart (Retail), ' + order.address + '</p>');
    printWin.document.write('<table><thead><tr><th style="border:1px solid #ddd;padding:8px;background:#f3f4f6">Product</th><th style="border:1px solid #ddd;padding:8px;background:#f3f4f6;text-align:center">Qty</th><th style="border:1px solid #ddd;padding:8px;background:#f3f4f6;text-align:right">Price</th><th style="border:1px solid #ddd;padding:8px;background:#f3f4f6;text-align:right">Total</th></tr></thead><tbody>' + itemsHtml + '</tbody><tfoot><tr><td colspan="3" style="border:1px solid #ddd;padding:8px;text-align:right;font-weight:bold">Grand Total</td><td style="border:1px solid #ddd;padding:8px;text-align:right;font-weight:bold">\u09F3' + total.toLocaleString() + '</td></tr></tfoot></table>');
    printWin.document.write('<div class="footer"><p>Wholesale Pro | Thank you for your business!</p></div>');
    printWin.document.write('</body></html>');
    printWin.document.close();
    printWin.focus();
    printWin.print();
}

document.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('.ws-view-order');
    if (viewBtn) { viewWholesalerOrder(parseInt(viewBtn.getAttribute('data-id'))); return; }
    var pdfBtn = e.target.closest('.ws-download-pdf');
    if (pdfBtn) { downloadWsInvoice(parseInt(pdfBtn.getAttribute('data-id'))); return; }
});

// Wholesaler filter
document.querySelectorAll('.ws-order-filter .dropdown-item').forEach(function (item) {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        wsOrderFilter = this.textContent.trim();
        document.getElementById('wsFilterLabel').textContent = wsOrderFilter === 'All' ? 'All Orders' : wsOrderFilter;
        renderWholesalerOrders();
    });
});

// Wholesaler print invoice button in modal
document.getElementById('wsPrintInvoiceBtn')?.addEventListener('click', function () {
    var idText = document.getElementById('detailOrderID').textContent;
    var id = parseInt(idText.replace('#ORD-', ''));
    if (id) downloadWsInvoice(id);
});

if (document.getElementById('wsOrdersContainer')) {
    renderWholesalerOrders();
}

/* ===== assets/js/delivery-man.js ===== */
document.addEventListener('DOMContentLoaded', function () {
    var markDeliveredBtn = document.querySelector('.btn-success.btn-lg');
    if (markDeliveredBtn) {
        markDeliveredBtn.addEventListener('click', function () {
            showToast('Delivery marked as completed!');
        });
    }
    document.querySelectorAll('.password-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = document.getElementById(this.getAttribute('data-toggle'));
            var icon = this.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('bi-eye');
                icon.classList.add('bi-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            }
        });
    });
});



