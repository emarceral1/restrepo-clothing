
// shop.js - renders products, filters, search
fetchProducts().then(products=>{
  window._products = products;
  const catSet = new Set(products.map(p=>p.category));
  const filter = document.getElementById('filter');
  catSet.forEach(c=>{ const opt = document.createElement('option'); opt.value=c; opt.innerText=c; filter.appendChild(opt); });
  renderProducts(products);

  document.getElementById('search').addEventListener('input', e=>{ applyFilters(); });
  filter.addEventListener('change', applyFilters);
  document.getElementById('sort').addEventListener('change', applyFilters);
});

function applyFilters(){
  const q = document.getElementById('search').value.toLowerCase();
  const cat = document.getElementById('filter').value;
  const sort = document.getElementById('sort').value;
  let items = window._products.slice();
  if(q) items = items.filter(p=>p.title.toLowerCase().includes(q) || (p.desc||'').toLowerCase().includes(q));
  if(cat) items = items.filter(p=>p.category===cat);
  if(sort==='price-asc') items.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') items.sort((a,b)=>b.price-a.price);
  renderProducts(items);
}

function renderProducts(products){
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('div'); card.className='product-card';
    card.innerHTML = `<img src="${p.img}" alt="${p.title}"><h3>${p.title}</h3><div class="muted">${p.category}</div><p class="price">$${p.price.toLocaleString('es-CO')}</p>`;
    const actions = document.createElement('div'); actions.style.marginTop='10px';
    const btn = document.createElement('button'); btn.className='btn'; btn.innerText='Ver'; btn.onclick = ()=> location.href = 'product.html?id='+p.id;
    const add = document.createElement('button'); add.style.marginLeft='8px'; add.innerText='Agregar'; add.onclick = ()=> addToCart(p);
    actions.appendChild(btn); actions.appendChild(add);
    card.appendChild(actions);
    container.appendChild(card);
  });
}
