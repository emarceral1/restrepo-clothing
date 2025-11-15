
// cart.js - manage cart page
function renderCart(){
  const cart = JSON.parse(localStorage.getItem('restrepo_cart')||'[]');
  window.restrepoCart = cart;
  const container = document.getElementById('cart-items');
  if(!container) return;
  if(cart.length===0){ container.innerHTML = '<p>Tu carrito está vacío.</p>'; document.getElementById('cart-total').innerText=''; return; }
  container.innerHTML = '';
  let total=0;
  cart.forEach((it, idx)=>{
    const div = document.createElement('div'); div.className='cart-item';
    div.innerHTML = `<div style="width:80px"><img src="${it.img||'https://via.placeholder.com/80'}" style="width:80px;height:80px;object-fit:cover;border-radius:6px"/></div><div style="flex:1"><strong>${it.title}</strong><div>Variant: ${it.variant||'--'}</div><div>$${it.price.toLocaleString('es-CO')}</div></div>`;
    const q = document.createElement('div'); q.innerHTML = '<button>-</button><span style="padding:0 8px">'+it.qty+'</span><button>+</button><br><button style="color:#c00">Remover</button>';
    q.querySelectorAll('button')[0].onclick = ()=> { if(it.qty>1){ it.qty--; cart[idx]=it; setCart(cart); renderCart(); } };
    q.querySelectorAll('button')[1].onclick = ()=> { it.qty++; cart[idx]=it; setCart(cart); renderCart(); };
    q.querySelectorAll('button')[2].onclick = ()=> { cart.splice(idx,1); setCart(cart); renderCart(); };
    div.appendChild(q);
    container.appendChild(div);
    total += it.price*it.qty;
  });
  document.getElementById('cart-total').innerText = 'Total: $'+total.toLocaleString('es-CO');
  // whatsapp link
  const itemsText = cart.map(i=>i.title + (i.variant? ' ('+i.variant+')':'') + ' x'+i.qty).join(', ');
  document.getElementById('pay-whatsapp').onclick = ()=> location.href = 'https://wa.me/573107775175?text=' + encodeURIComponent('Hola, quiero comprar: ' + itemsText + ' Total: $'+total.toLocaleString('es-CO'));
  // prepare for PayPal demo usage by exposing total in USD approx
  window.restrepoCart = cart;
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', renderCart);
