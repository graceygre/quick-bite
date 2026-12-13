const checkoutLayout = document.querySelector('.js-checkout-layout');
const checkoutEmpty = document.querySelector('.js-checkout-empty');
const checkoutForm = document.querySelector('.js-checkout-form');
const checkoutSummary = document.querySelector('.js-checkout-summary');
const confirmationBox = document.querySelector('.js-confirmation');

const PHONE_PATTERN = /^(?:\+254|0)[17]\d{8}$/;

const PAYMENT_LABELS = {
  cash: 'Cash on delivery',
  mpesa: 'M-Pesa'
};

const fieldRules = [
  {
    inputId: 'customer-name',
    errorClass: '.js-error-name',
    check: (value) => value.length < 2 ? 'Please enter your full name.' : ''
  },
  {
    inputId: 'customer-phone',
    errorClass: '.js-error-phone',
    check: (value) => {
      const digitsOnly = value.replace(/\s+/g, '');
      return PHONE_PATTERN.test(digitsOnly) ? '' : 'Enter a valid phone number, like 0712 345 678.';
    }
  },
  {
    inputId: 'customer-address',
    errorClass: '.js-error-address',
    check: (value) => value.length < 8 ? 'Please enter a delivery address (street, estate, landmark).' : ''
  }
];

function renderCheckoutSummary(){
  const totals = getCartTotals();

  if (totals.lines.length === 0){
    checkoutLayout.hidden = true;
    checkoutEmpty.hidden = false;
    return;
  }

  let linesHTML = '';

  totals.lines.forEach((line) => {
    linesHTML += `
      <div class="summary-row">
        <span>${line.quantity} &times; ${line.name}</span>
        <span>${formatKsh(line.lineTotal)}</span>
      </div>
    `;
  });

  checkoutSummary.innerHTML = `
    <h2 class="summary-title">Your order</h2>
    ${linesHTML}
    <div class="summary-row"><span>Subtotal</span><span>${formatKsh(totals.subtotal)}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${formatKsh(totals.delivery)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatKsh(totals.total)}</span></div>
    <a href="cart.html" class="edit-cart-link">Edit cart</a>
  `
}

function validateForm(){
  let isValid = true;
  let firstInvalidInput = null;

  fieldRules.forEach((rule) => {
    const input = document.getElementById(rule.inputId);
    const errorElement =  document.querySelector(rule.errorClass);
    const message = rule.check(input.value.trim());

    errorElement.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false')

    if (message){
      isValid = false;

      if(!firstInvalidInput){
        firstInvalidInput = input;
      }
    }
  });

  if (firstInvalidInput){
    firstInvalidInput.focus();
  }
   return isValid;

}

function placeOrder(){
  const totals = getCartTotals();

  const order = {
    id: `QB-${Date.now().toString().slice(-6)}`,
    name: document.getElementById('customer-name').value.trim(),
    phone: document.getElementById('customer-phone').value.trim(),
    address: document.getElementById('customer-address').value.trim(),
    payment: checkoutForm.querySelector('input[name="payment"]:checked').value,
    totals
  };

  clearCart();
  showConfirmation(order);
}

function showConfirmation(order){
  document.querySelector('.js-confirm-id').textContent = order.id;
  document.querySelector('.js-confirm-total').textContent = formatKsh(order.totals.total);
  document.querySelector('.js-confirm-payment').textContent = PAYMENT_LABELS[order.payment];
  document.querySelector('.js-confirm-address').textContent = order.address;
  document.querySelector('.js-confirm-phone').textContent = order.phone;

  const itemsList = document.querySelector('.js-confirm-items');
  itemsList.innerHTML = '';

  order.totals.lines.forEach((line) => {
    const listItem = document.createElement('li');
    listItem.textContent = `${line.quantity} \u00D7 ${line.name}`;
    itemsList.appendChild(listItem);
  });

  checkoutLayout.hidden = true;
  confirmationBox.hidden = false;

  window.scrollTo({top: 0});
  document.querySelector('.confirmation-title').focus();
}

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault(); 

  if(validateForm()){
    placeOrder();
  }
});

renderCheckoutSummary();
