// ============================================================
// main.js — Shared: Search, Cart, Validation, Mobile Nav
// ============================================================

// ── Cart ─────────────────────────────────────────────────────
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function updateCartBadge() {
    const cart = getCart();
    const total = cart.reduce((s, i) => s + i.qty, 0);
    $('.cart-badge').text(total).toggleClass('d-none', total === 0);
}
function addToCart(id, name, price, image) {
    const cart = getCart();
    const existing = cart.find(i => i.id === id);
    if (existing) { existing.qty += 1; } else { cart.push({ id, name, price, image, qty: 1 }); }
    saveCart(cart);
    updateCartBadge();
    showToast(`"${name}" added to cart!`);
}

// ── Toast ─────────────────────────────────────────────────────
function showToast(msg) {
    let $c = $('#liveToast');
    if (!$c.length) {
        $('body').append(`
      <div id="liveToast" class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index:9999">
        <div class="toast align-items-center text-bg-success border-0" role="alert">
          <div class="d-flex">
            <div class="toast-body fw-semibold" id="toastMsg"></div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
          </div>
        </div>
      </div>`);
        $c = $('#liveToast');
    }
    $('#toastMsg').text(msg);
    const t = new bootstrap.Toast($c.find('.toast')[0], { delay: 2500 });
    t.show();
}

// ── Global Search ─────────────────────────────────────────────
function doSearch(q) {
    const query = (q || '').trim();
    if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
}
function initSearch() {
    // Desktop search
    $('#navSearchBtn').on('click', function () { doSearch($('#navSearchInput').val()); });
    $('#navSearchInput').on('keydown', function (e) { if (e.key === 'Enter') doSearch($(this).val()); });
    // Mobile search
    $('#mobileSearchBtn').on('click', function () { doSearch($('#mobileSearchInput').val()); });
    $('#mobileSearchInput').on('keydown', function (e) { if (e.key === 'Enter') doSearch($(this).val()); });
}

// ── Scroll to Top ─────────────────────────────────────────────
function initScrollTop() {
    $(window).on('scroll', function () {
        $('#scrollTopBtn').toggleClass('show', $(this).scrollTop() > 300);
    });
    $('#scrollTopBtn').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 400);
    });
}

// ── Mobile Nav ────────────────────────────────────────────────
function initMobileNav() {
    // Hamburger toggles drawer
    $('#navToggler').on('click', function () {
        $('#mobileNav').toggleClass('open');
        const open = $('#mobileNav').hasClass('open');
        $(this).html(open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>');
        if (open) $('#mobileSearchBar').removeClass('open'); // close search if open
    });

    // Search icon toggles mobile search bar
    $('#searchToggleBtn').on('click', function () {
        $('#mobileSearchBar').toggleClass('open');
        $('#mobileNav').removeClass('open');
        $('#navToggler').html('<i class="bi bi-list"></i>');
        if ($('#mobileSearchBar').hasClass('open')) $('#mobileSearchInput').focus();
    });
}

// ── Filter Sidebar (Products page) ────────────────────────────
function initFilterToggle() {
    $('#filterToggleBtn').on('click', function () {
        $('#filterSidebar').toggleClass('open');
        const open = $('#filterSidebar').hasClass('open');
        $(this).html(open
            ? '<i class="bi bi-funnel-fill me-2"></i>Hide Filters <i class="bi bi-chevron-up float-end"></i>'
            : '<i class="bi bi-funnel me-2"></i>Show Filters <i class="bi bi-chevron-down float-end"></i>');
    });
}

// ── Contact Form Validation (jQuery) ─────────────────────────
function initContactValidation() {
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        let valid = true;

        const name = $('#contactName').val().trim();
        if (name.length < 2) { $('#nameError').text('Please enter your full name (min 2 chars).').show(); valid = false; }
        else { $('#nameError').hide(); }

        const email = $('#contactEmail').val().trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#emailError').text('Please enter a valid email address.').show(); valid = false; }
        else { $('#emailError').hide(); }

        const phone = $('#contactPhone').val().trim();
        if (phone && !/^\+?[\d\s\-]{7,15}$/.test(phone)) { $('#phoneError').text('Enter a valid phone number.').show(); valid = false; }
        else { $('#phoneError').hide(); }

        const subject = $('#contactSubject').val().trim();
        if (subject.length < 3) { $('#subjectError').text('Subject must be at least 3 characters.').show(); valid = false; }
        else { $('#subjectError').hide(); }

        const message = $('#contactMessage').val().trim();
        if (message.length < 10) { $('#messageError').text('Message must be at least 10 characters.').show(); valid = false; }
        else { $('#messageError').hide(); }

        if (valid) {
            $('#contactForm')[0].reset();
            $('#formSuccess').fadeIn().delay(4000).fadeOut();
        }
    });
}

// ── DOM Ready ─────────────────────────────────────────────────
$(function () {
    updateCartBadge();
    initSearch();
    initScrollTop();
    initMobileNav();
    initFilterToggle();
    initContactValidation();
});