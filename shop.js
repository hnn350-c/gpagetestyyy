
(function(){
  function money(n){ return '$' + n.toFixed(2); }
  function render(){
    const root = document.getElementById('gridShop');
    if(!root) return;
    const list = (window.productos||[]);
    root.innerHTML = list.map(p => `
      <article class="card-prod" data-id="${p.id}" onclick="location.href='product.html?id=${p.id}'">
        <img src="${p.imgs[0]}" alt="${p.nombre}">
        <div class="card-body">
          <span class="badge">${p.animalTag}</span>
          <div class="card-title">${p.nombre}</div>
          <div class="card-desc">${p.animal}</div>
          <div class="price">${money(p.precio)}</div>
          <div class="row">
            <button class="btn" onclick="event.stopPropagation(); addToCart('${p.id}',1,false)">Agregar al carrito</button>
            <button class="btn btn-dark" onclick="event.stopPropagation(); buyNow('${p.id}')">Comprar ahora</button>
          </div>
        </div>
      </article>
    `).join('');
  }
  document.addEventListener('DOMContentLoaded', render);
})();
