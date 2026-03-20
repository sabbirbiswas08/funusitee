/* =============================================================
   COD STORE TEMPLATE — app.js
   Supabase INSERT · Form Validation · Order Summary Logic
   =============================================================

   ┌────────────────────────────────────────────────────────┐
   │  ★ BEGINNER CUSTOMIZATION — EDIT THESE VARIABLES ★    │
   └────────────────────────────────────────────────────────┘ */

// ── 1. STORE INFO ──────────────────────────────────────────
const STORE_NAME        = "YOUR STORE NAME";

// ── 2. PRODUCT INFO ────────────────────────────────────────
const PRODUCT_NAME      = "YOUR PRODUCT NAME";
const PRODUCT_DESCRIPTION = "YOUR PRODUCT DESCRIPTION — crafted to deliver real results. Order now and pay only when it arrives at your door.";

// ── 3. PRICING ─────────────────────────────────────────────
const PRICE_PER_UNIT    = 49;
const CURRENCY          = "USD";          // e.g. "USD", "EUR", "BDT"

// ── 4. VARIANTS ────────────────────────────────────────────
const VARIANTS = [
  "Variant A",
  "Variant B",
  "Variant C",
];

// ── 5. DEFAULT COUNTRY ─────────────────────────────────────
const DEFAULT_COUNTRY   = "United States";

// ── 6. SUPABASE CONFIG ─────────────────────────────────────
const SUPABASE_URL            = "https://qitpqoxcpudsuttyylni.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_6JkRDR4OooV0bovfVBFZuQ_7jIB6NEA";

/* =============================================================
   DO NOT EDIT BELOW UNLESS YOU KNOW WHAT YOU'RE DOING
   ============================================================= */

// ── COUNTRIES LIST ─────────────────────────────────────────
const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina",
  "Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain",
  "Bangladesh","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia",
  "Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria",
  "Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Chad","Chile",
  "China","Colombia","Congo","Costa Rica","Croatia","Cuba","Cyprus",
  "Czech Republic","Denmark","Dominican Republic","Ecuador","Egypt",
  "El Salvador","Estonia","Ethiopia","Finland","France","Georgia",
  "Germany","Ghana","Greece","Guatemala","Guinea","Haiti","Honduras",
  "Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland",
  "Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya",
  "Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Libya","Lithuania",
  "Luxembourg","Madagascar","Malaysia","Maldives","Mali","Malta","Mexico",
  "Moldova","Mongolia","Morocco","Mozambique","Myanmar","Namibia","Nepal",
  "Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea",
  "Norway","Oman","Pakistan","Palestine","Panama","Paraguay","Peru",
  "Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda",
  "Saudi Arabia","Senegal","Serbia","Sierra Leone","Singapore","Slovakia",
  "Somalia","South Africa","South Korea","Spain","Sri Lanka","Sudan",
  "Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand",
  "Tunisia","Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates",
  "United Kingdom","United States","Uruguay","Uzbekistan","Venezuela",
  "Vietnam","Yemen","Zambia","Zimbabwe"
];

// ── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyStoreInfo();
  populateCountries();
  populateVariants();
  initQuantity();
  initOrderSummary();
  initForm();
  document.getElementById('year').textContent = new Date().getFullYear();
});

// ─────────────────────────────────────────────────────────
// 1. Apply store / product info to DOM
// ─────────────────────────────────────────────────────────
function applyStoreInfo() {
  // Page title
  document.getElementById('page-title').textContent = STORE_NAME;

  // Header & Footer
  document.getElementById('header-store-name').textContent    = STORE_NAME;
  document.getElementById('footer-store-name').textContent    = STORE_NAME;
  document.querySelectorAll('.footer-copy-name').forEach(el => el.textContent = STORE_NAME);

  // Hero
  document.getElementById('hero-product-name').textContent  = PRODUCT_NAME;
  document.getElementById('hero-product-desc').textContent  = PRODUCT_DESCRIPTION;
  document.getElementById('hero-price').textContent         = `${CURRENCY} ${PRICE_PER_UNIT}`;

  // Summary
  document.getElementById('summary-product-name').textContent = PRODUCT_NAME;
  document.getElementById('summary-unit-price').textContent   = `${CURRENCY} ${PRICE_PER_UNIT.toFixed(2)}`;
}

// ─────────────────────────────────────────────────────────
// 2. Populate country <select>
// ─────────────────────────────────────────────────────────
function populateCountries() {
  const sel = document.getElementById('country');
  COUNTRIES.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    if (c === DEFAULT_COUNTRY) opt.selected = true;
    sel.appendChild(opt);
  });
}

// ─────────────────────────────────────────────────────────
// 3. Populate variant <select>
// ─────────────────────────────────────────────────────────
function populateVariants() {
  const sel = document.getElementById('product_variant');
  VARIANTS.forEach((v, i) => {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    if (i === 0) opt.selected = true;
    sel.appendChild(opt);
  });

  // Update summary when variant changes
  sel.addEventListener('change', () => {
    document.getElementById('summary-variant').textContent = sel.value;
  });
  document.getElementById('summary-variant').textContent = VARIANTS[0];
}

// ─────────────────────────────────────────────────────────
// 4. Quantity ± buttons
// ─────────────────────────────────────────────────────────
function initQuantity() {
  const qtyInput = document.getElementById('quantity');
  document.getElementById('qty-minus').addEventListener('click', () => {
    const v = parseInt(qtyInput.value, 10);
    if (v > 1) { qtyInput.value = v - 1; updateSummary(); }
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    const v = parseInt(qtyInput.value, 10);
    if (v < 99) { qtyInput.value = v + 1; updateSummary(); }
  });
}

// ─────────────────────────────────────────────────────────
// 5. Live order summary
// ─────────────────────────────────────────────────────────
function initOrderSummary() {
  document.getElementById('quantity').addEventListener('change', updateSummary);
  updateSummary();
}

function updateSummary() {
  const qty   = Math.max(1, parseInt(document.getElementById('quantity').value, 10) || 1);
  const total = PRICE_PER_UNIT * qty;
  document.getElementById('summary-qty').textContent   = qty;
  document.getElementById('summary-total').textContent = `${CURRENCY} ${total.toFixed(2)}`;
}

// ─────────────────────────────────────────────────────────
// 6. Form validation + Supabase submit
// ─────────────────────────────────────────────────────────
function initForm() {
  const form    = document.getElementById('orderForm');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    hideBanners();

    if (!validateForm()) return;

    // Build payload
    const qty = parseInt(document.getElementById('quantity').value, 10);
    const payload = {
      customer_name:    field('customer_name'),
      phone:            field('phone'),
      email:            field('email') || null,
      city:             field('city'),
      address:          field('address'),
      country:          field('country'),
      product_name:     PRODUCT_NAME,
      product_variant:  field('product_variant'),
      quantity:         qty,
      notes:            field('notes') || null,
      status:           'pending',
    };

    setLoading(true);
    try {
      const client = supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      const { error } = await client.from('orders').insert([payload]);
      if (error) throw error;

      // ✅ Success
      document.getElementById('success-banner').hidden = false;
      form.reset();
      document.getElementById('quantity').value = 1;
      populateVariants(); // re-sync variant summary
      updateSummary();
      window.scrollTo({ top: document.getElementById('success-banner').offsetTop - 100, behavior: 'smooth' });
    } catch (err) {
      console.error('Supabase error:', err);
      document.getElementById('error-banner').hidden = false;
      window.scrollTo({ top: document.getElementById('error-banner').offsetTop - 100, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  });
}

function field(id) {
  return document.getElementById(id)?.value?.trim() ?? '';
}

function setLoading(on) {
  const btn     = document.getElementById('submit-btn');
  const txt     = document.getElementById('btn-text');
  const spinner = document.getElementById('btn-spinner');
  btn.disabled  = on;
  txt.hidden    = on;
  spinner.hidden = !on;
}

function hideBanners() {
  document.getElementById('success-banner').hidden = true;
  document.getElementById('error-banner').hidden   = true;
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.is-error').forEach(el => el.classList.remove('is-error'));
}

function setError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input)  input.classList.add('is-error');
  if (err)    err.textContent = msg;
}

function validateForm() {
  let valid = true;

  // customer_name
  if (!field('customer_name')) {
    setError('customer_name', 'err-name', 'Full name is required.');
    valid = false;
  }

  // phone
  const phone = field('phone');
  if (!phone) {
    setError('phone', 'err-phone', 'Phone number is required.');
    valid = false;
  } else if (phone.replace(/[\s\-\+\(\)]/g, '').length < 6) {
    setError('phone', 'err-phone', 'Please enter a valid phone number.');
    valid = false;
  }

  // email (optional, but validate format if provided)
  const email = field('email');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('email', 'err-email', 'Please enter a valid email address.');
    valid = false;
  }

  // address
  if (!field('address')) {
    setError('address', 'err-address', 'Street address is required.');
    valid = false;
  }

  // city
  if (!field('city')) {
    setError('city', 'err-city', 'City is required.');
    valid = false;
  }

  // country
  if (!field('country')) {
    setError('country', 'err-country', 'Please select a country.');
    valid = false;
  }

  // variant
  if (!field('product_variant')) {
    setError('product_variant', 'err-variant', 'Please select a variant.');
    valid = false;
  }

  // quantity
  const qty = parseInt(document.getElementById('quantity').value, 10);
  if (!qty || qty < 1 || qty > 99) {
    document.getElementById('err-qty').textContent = 'Please enter a valid quantity (1–99).';
    valid = false;
  }

  return valid;
}
