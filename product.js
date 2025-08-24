/* back-btn injected */
// product.js (productos schema)
function loadProduct(){
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const p = (window.productos||[]).find(x=> x.id===id);
  const root = document.getElementById('product-page');
  if(!root){ return; }
  if(!p){
    root.innerHTML = '<div class="container"><h2>Producto no encontrado</h2><p><a class="btn" href="index.html#productos">Volver</a></p></div>';
    return;
  }
  const bg = p.imgs[0];
  root.innerHTML = `<section class="product-page">
  <div class="product-card">
    <button class="back-btn icon" onclick="goBack()" aria-label="Regresar">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>
    </button>

    <div class="page-two-col">
      <div class="left" style="background-image:url('${bg}')">
        <img src="${p.imgs[0]}" alt="${p.nombre}">
      </div>

      <div class="right">
        <h2 class="prod-title">${p.nombre}</h2>
        <p class="muted pill">${p.animal}</p>
        <p class="prod-desc">${p.desc}</p>
        <ul class="features">
          ${(p.features||[p.animal]).slice(0,5).map(f=>`<li>${f}</li>`).join('')}
        </ul>
        <p class="price"><strong>$${p.precio}</strong></p>

        <div class="actions">
          <button class="btn" onclick="addToCart('${p.id}',1,false)">Agregar al carrito</button>
          <button class="btn btn-dark" onclick="buyNow('${p.id}')">Comprar ahora</button>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
window.addEventListener('DOMContentLoaded', loadProduct);


function goBack(){
  if (window.history.length > 1) {
    history.back();
  } else {
    const params = new URLSearchParams(location.search);
    const from = params.get('from');
    if(from==='result'){ location.href='result.html'; }
    else if(from==='shop'){ location.href='shop.html'; }
    else { location.href='index.html'; }
  }
}
