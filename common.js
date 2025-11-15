
// common.js - shared utilities: cart, favorites, product loader
window.RESTREPO_WA = '+573107775175';

function fetchProducts(){
  // load localStorage override first (admin panel) then fallback to products.json
  const local = JSON.parse(localStorage.getItem('restrepo_products')||'null');
  if(local && local.length) return Promise.resolve(local);
  return fetch('products.json').then(r=>r.json());
}

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('restrepo_cart')||'[]');
  document.getElementById('cart-count') && (document.getElementById('cart-count').innerText = cart.reduce((s,i)=>s+i.qty,0));
  window.restrepoCart = cart;
}

function addToCart(product, variant=null){
  const cart = JSON.parse(localStorage.getItem('restrepo_cart')||'[]');
  const idx = cart.findIndex(c=>c.id===product.id && c.variant===variant);
  if(idx>=0) cart[idx].qty += 1; else cart.push({id:product.id, title:product.title, price:product.price, qty:1, variant});
  localStorage.setItem('restrepo_cart', JSON.stringify(cart));
  updateCartCount();
  return alert('Agregado al carrito');
}

function setCart(cart){
  localStorage.setItem('restrepo_cart', JSON.stringify(cart));
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', updateCartCount);
