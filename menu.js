
function renderMenu(){
  let menuHTML = '';

  menuItems.forEach((item) => {
    menuHTML += `
      <article class="menu-card" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" class="menu-img" loading="lazy">
          <div class="menu-body">
            <h3 class="menu-name">${item.name}</h3>
            <p class="menu-desc">${item.description}</p>
            <p class="menu-price">Ksh ${item.priceKsh.toLocaleString()}</p>
            <button class="btn menu-add-btn js-add-to-cart" data-item-id="${item.id}">Add to cart</button>
          </div>
      </article>
    `;
  });

  document.querySelector('.js-menu-grid').innerHTML = menuHTML;

  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', ()=>{
      addToCart(button.dataset.itemId);

      button.textContent = 'Added \u2713';
      setTimeout(() => {
        button.textContent = 'Add to cart';
      }, 1000);
    });
  });
}

renderMenu();