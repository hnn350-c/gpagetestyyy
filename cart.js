// cart.js unified
let cart = JSON.parse(localStorage.getItem('cart')||'[]');

function saveCart(){ localStorage.setItem('cart', JSON.stringify(cart)); }

function addToCart(id, qty=1, goCheckout=false){
  const p = (window.productos||[]).find(x=> x.id===id);
  if(!p) return;
  const item = cart.find(x=> x.id===id);
  if(item){ item.qty += qty; } else { cart.push({ id:p.id, nombre:p.nombre, precio:p.precio, img:p.imgs[0], qty: qty }); }
  saveCart();
  if(goCheckout){ window.location.href='checkout.html'; }
}

function buyNow(id){
  const p = (window.productos||[]).find(x=> x.id===id);
  if(!p) return;
  cart = [{ id:p.id, nombre:p.nombre, precio:p.precio, img:p.imgs[0], qty:1 }];
  saveCart();
  window.location.href='checkout.html';
}

function changeQuantity(id, delta){
  const it = cart.find(x=> x.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty<=0){ cart = cart.filter(x=> x.id!==id); }
  saveCart(); renderCartTable();
}

function removeFromCart(id){
  cart = cart.filter(x=> x.id!==id);
  saveCart(); renderCartTable();
}

function renderCartTable(){
  const el = document.getElementById('cartTable');
  if(!el) return;
  if(cart.length===0){ el.innerHTML = '<p>Tu carrito está vacío.</p>'; return; }
  const total = cart.reduce((s,x)=> s + x.precio*x.qty, 0);
  el.innerHTML = cart.map(x=>`
    <div class="cart-row">
      <img src="${x.img}" alt="${x.nombre}" class="thumb">
      <div class="cart-info">
        <div class="cart-name">${x.nombre}</div>
        <div class="cart-meta">$${(x.precio).toFixed(2)} • ${x.id}</div>
      </div>
      <div class="cart-qty">
        <button class="icon-btn qty minus" title="Disminuir" onclick="changeQuantity('${x.id}',-1)"><span>−</span></button>
        <span class="qty-val">${x.qty}</span>
        <button class="icon-btn qty plus" title="Aumentar" onclick="changeQuantity('${x.id}',1)"><span>+</span></button>
      </div>
      <button class="icon-btn danger" title="Eliminar" onclick="removeFromCart('${x.id}')""><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 6h18M8 6V4h8v2m-9 3h10l-1 12H8L7 9z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button>
    </div>
  `).join('') + `<div class="cart-total"><strong>Total:</strong> $${total.toFixed(2)}</div>`;
  const chk = document.getElementById('checkoutBtn');
  if(chk){ chk.onclick = () => { window.location.href='checkout.html'; }; }
}

window.addEventListener('DOMContentLoaded', renderCartTable);


function cartCountFromStorage(){
  try{
    const arr = JSON.parse(localStorage.getItem('cart')||'[]');
    return arr.reduce((sum,x)=> sum + (x.qty||x.quantity||1), 0);
  }catch(e){ return 0; }
}

function updateCartBadge(){
  const el = document.getElementById('cart-count');
  if(el){ el.textContent = cartCountFromStorage(); }
}

// Actualizar badge al cargar
document.addEventListener('DOMContentLoaded', updateCartBadge);

// También expone un evento simple cada vez que cambia el carrito
function cartChanged(){ updateCartBadge(); }

// Reescribir funciones para disparar update
const _saveCart = saveCart;
saveCart = function(){ _saveCart(); updateCartBadge(); };

const _addToCart = addToCart;
addToCart = function(id, qty=1, goCheckout=false){ _addToCart(id, qty, goCheckout); updateCartBadge(); };

const _removeFromCart = removeFromCart;
removeFromCart = function(id){ _removeFromCart(id); updateCartBadge(); };

const _changeQuantity = changeQuantity;
changeQuantity = function(id, delta){ _changeQuantity(id, delta); updateCartBadge(); };
