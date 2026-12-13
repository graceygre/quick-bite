function renderCart() {
  const listElement = document.querySelector('.js-cart-list');
  const summaryElement = document.querySelector('.js-cart-summary')

  let listHTML = '';
  let subtotal = 0;

  cart.forEach((cartItem) => {
    const item = getMenuItem(cartItem.id);

    if (!item) {
      return;
    }

    const lineTotal = item.priceKsh * cartItem.quantity;
    subtotal += lineTotal;

    listHTML += `
       <article class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy">

        <div class="cart-item-info">
          <h2 class="cart-item-name">${item.name}</h2>
          <p class="cart-item-price">${formatKsh(item.priceKsh)} each</p>

          <div class="cart-item-controls">
            <button class="qty-btn" data-action="decrease" data-item-id="${item.id}" aria-label="Decrease quantity of ${item.name}">&minus;</button>
            <span class="qty-value">${cartItem.quantity}</span>
            <button class="qty-btn" data-action="increase" data-item-id="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>

            <span class="cart-line-total">${formatKsh(lineTotal)}</span>

            <button class="remove-btn" data-action="remove" data-item-id="${item.id}">Remove</button>
          </div>
        </div>
      </article>
    `;
  });

  if (listHTML === ''){
    listElement.innerHTML = `
      <div class="cart-empty">
        <p>Your cart is empty.</p>
        <a href="menu.html" class="btn">Browse the menu</a>
      </div>
    `;
    summaryElement.innerHTML = '';
    return;
  }

  const total = subtotal + DELIVERY_FEE_KSH;

  listElement.innerHTML = listHTML;
  summaryElement.innerHTML = `
    <h2 class="summary-title">Order summary</h2>
    <div class="summary-row"><span>Subtotal</span><span>${formatKsh(subtotal)}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${formatKsh(DELIVERY_FEE_KSH)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatKsh(total)}</span></div>
    <a href="checkout.html" class="btn checkout-btn">Proceed to checkout</a>
  `;
}

document.querySelector('.js-cart-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');

  if(!button){
    return;
  }

  const {action, itemId} = button.dataset;
  console.log('clicked', action, itemId);

  if (action === 'increase'){
    updateQuantity(itemId, 1);
  } else if (action === 'decrease') {
    updateQuantity(itemId, -1);
  } else if (action === 'remove') {
    removeFromCart(itemId);
  }

  renderCart();
});

renderCart();