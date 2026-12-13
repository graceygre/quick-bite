const CART_KEY = 'quick-bite-cart';

function loadCart(){
  try{
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

let cart = loadCart() 


function saveCart(){
  try{
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  } catch (error) {
    console.error('Could not save the cart:', error);
  }
}

function addToCart(itemId){
  const existingItem = cart.find((cartItem) => cartItem.id === itemId);

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({id: itemId, quantity: 1})
  }

  saveCart();
  updateCartCount();
}

function removeFromCart(itemId){
  cart = cart.filter((cartItem) => cartItem.id !== itemId);

  saveCart();
  updateCartCount();
}

function updateQuantity(itemId, change){
  const cartItem = cart.find((item) => item.id === itemId);

  if (!cartItem){
    return;
  }

  cartItem.quantity += change;

  if (cartItem.quantity <= 0) {
    removeFromCart(itemId);
    return;
  }

  saveCart();
  updateCartCount();
}

function getCartQuantity () {
  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return totalQuantity;
}

function updateCartCount (){
document.querySelectorAll('.js-cart-count').forEach((element) => {
  element.textContent = getCartQuantity();
});
}

updateCartCount();

const DELIVERY_FEE_KSH = 100;

function getMenuItem(itemId){
  return menuItems.find((item) => item.id === itemId);
}

function formatKsh(amount) {
  return `Ksh. ${amount.toLocaleString()}`;
}

function clearCart () {
  cart = [];
  saveCart();
  updateCartCount();
}

function getCartTotals(){
  const lines = [];
  let subtotal = 0;

  cart.forEach((cartItem) => {
    const item = getMenuItem(cartItem.id);

    if (!item){
      return;
    }

    const lineTotal = item.priceKsh * cartItem.quantity;
    subtotal += lineTotal;

    lines.push({name: item.name, quantity: cartItem.quantity, lineTotal});
  });

  const delivery = lines.length > 0? DELIVERY_FEE_KSH : 0;
  return {lines, subtotal, delivery, total: subtotal + delivery};
}