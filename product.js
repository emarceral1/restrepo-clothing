
// product.js - render single product based on ?id=
function qs(name){ return new URLSearchParams(location.search).get(name); }
const id = Number(qs('id'));
if(!id) document.getElementById('product-detail').innerText = 'Producto no encontrado';
else fetchProducts().then(products=>{
  const p = products.find(x=>x.id===id);
  if(!p) return document.getElementById('product-detail').innerText='No existe.';
  const el = document.getElementById('product-detail');
  el.innerHTML = `<div class="product-detail-grid"><img src="${p.img}" alt="${p.title}"><div><h1>${p.title}</h1><p class="muted">${p.category}</p><p>${p.desc}</p><div class="price">$${p.price.toLocaleString('es-CO')}</div></div></div>`;
  // variants
  if(p.variants && p.variants.length){
    const sel = document.createElement('select');
    p.variants.forEach(v=>{ const o=document.createElement('option'); o.value=v; o.innerText=v; sel.appendChild(o); });
    el.querySelector('div').appendChild(sel);
    const add = document.createElement('button'); add.className='btn'; add.innerText='Agregar al carrito'; add.onclick = ()=> addToCart(p, sel.value);
    el.querySelector('div').appendChild(add);
  } else {
    const add = document.createElement('button'); add.className='btn'; add.innerText='Agregar al carrito'; add.onclick = ()=> addToCart(p,null);
    el.querySelector('div').appendChild(add);
  }
});
