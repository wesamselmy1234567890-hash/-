const addButtons = document.querySelectorAll('.add-to-cart');
const cart = document.getElementById('cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');
const cartBtn = document.getElementById('cart-btn');

let cartArray = [];

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        const product = button.parentElement;
        const title = product.querySelector('h3').innerText;
        const price = parseInt(product.querySelector('p').innerText.replace('السعر: $', ''));
        cartArray.push({ title, price });
        updateCart();
    });
});

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;
    cartArray.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.title} - $${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });
    cartCount.textContent = cartArray.length;
    cartTotal.textContent = total;
}

clearCartBtn.addEventListener('click', () => {
    cartArray = [];
    updateCart();
});

cartBtn.addEventListener('click', () => {
    cart.classList.toggle('hidden');
});
