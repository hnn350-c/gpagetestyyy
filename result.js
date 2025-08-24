// result.js — restaurado y pulido (manteniendo look & feel)
(function(){
  const ANIMAL_INFO = {
  "serpiente": {
    "legend": "La serpiente representa transformación, adaptación y un instinto natural para renovarse frente a la adversidad. Quien se identifica con este animal sabe dejar atrás lo que no sirve, adaptarse con inteligencia a los cambios y renacer con más claridad.",
    "traits": [
      "Transformación",
      "Adaptación",
      "Renovación"
    ]
  },
  "doberman": {
    "legend": "El dóberman simboliza lealtad, disciplina y enfoque. Es protector con los suyos y mantiene la vista en sus objetivos incluso bajo presión. Inspira convicción, precisión y compromiso con los principios propios.",
    "traits": [
      "Lealtad",
      "Disciplina",
      "Enfoque"
    ]
  },
  "cienpies": {
    "legend": "El cienpiés refleja resistencia, persistencia y la capacidad de avanzar paso a paso incluso en terrenos difíciles. Representa a quienes no se detienen frente a los obstáculos y sostienen el ritmo hasta llegar.",
    "traits": [
      "Resistencia",
      "Persistencia",
      "Fuerza interior"
    ]
  },
  "tigre": {
    "legend": "El tigre simboliza fuerza, independencia y determinación. Personas con este animal destacan por su iniciativa y su visión para actuar con firmeza sin seguir a la multitud.",
    "traits": [
      "Fuerza",
      "Independencia",
      "Determinación"
    ]
  },
  "oso": {
    "legend": "El oso representa poder, introspección y equilibrio. Invita a actuar con paciencia y estrategia, confiando en la fortaleza interior y respetando los ciclos de descanso y empuje.",
    "traits": [
      "Poder",
      "Introspección",
      "Equilibrio"
    ]
  }
};

  function titleCaseAnimal(tag){
    const map = {
      'doberman':'Dóberman',
      'aguila':'Águila',
      'águila':'Águila',
      'lobo':'Lobo',
      'tigre':'Tigre',
      'oso':'Oso',
      'zorro':'Zorro',
      'buho':'Búho',
      'búho':'Búho',
      'serpiente':'Serpiente',
      'cienpies':'Cienpiés',
      'ciempiés':'Cienpiés'
    };
    if(!tag) return '';
    const key = String(tag).toLowerCase();
    return map[key] || (key.charAt(0).toUpperCase()+key.slice(1));
  }

  const INSIGHTS = {
    doberman: "Lealtad, obediencia y reflejos rápidos: energía enfocada para proteger y avanzar.",
    aguila: "Visión a larga distancia y precisión de ataque: perspectiva y foco.",
    lobo: "Trabajo en equipo y estrategia de manada: lealtad y liderazgo compartido.",
    tigre: "Potencia silenciosa y determinación: independencia y empuje.",
    oso: "Resistencia y temple en cualquier terreno: paciencia con fuerza.",
    zorro: "Ingenio adaptable: creatividad para resolver en silencio.",
    buho: "Observación nocturna y calma: intuición analítica.",
    serpiente: "Lectura fina del entorno: precisión y timing.",
    cienpies: "Movimiento constante y resiliente: constancia y capacidad de reacción."
  };

  function normalizeId(v){
    if(!v) return v;
    return String(v).toLowerCase().replace(/-cap|\.html|\.htm/g,'').replace(/\s+/g,'').replace(/gorra/g,'');
  }

  function findProduct(){
    const params = new URLSearchParams(location.search);
    let id = params.get('animal') || params.get('id') || '';
    const nid = normalizeId(id);
    const list = (window.productos||[]);
    // 1) match by id exact o normalizado
    let p = list.find(x => normalizeId(x.id) === nid);
    if(p) return p;
    // 2) por animalTag
    p = list.find(x => normalizeId(x.animalTag) === nid);
    if(p) return p;
    // 3) por nombre contiene
    p = list.find(x => normalizeId(x.nombre).includes(nid));
    if(p) return p;
    // 4) si nos pasaron el tag directo (p.ej. "?animal=doberman") elegir el primero con ese tag
    if(nid) p = list.find(x => normalizeId(x.animalTag) === nid);
    return p || null;
  }

  function render(){
    const root = document.getElementById('result-page');
    if(!root) return;

    const p = findProduct();
    if(!p){
      root.innerHTML = template(p);
    try{
      const thumbs = document.querySelector('.result-thumbs');
      const mainImg = document.getElementById('mainResultImg');
      if(thumbs && mainImg && Array.isArray(p.imgs)){
        thumbs.innerHTML = p.imgs.map((src,i)=> `<button class="thumb${i===0?' active':''}" data-src="${src}" aria-label="Vista ${i+1}"><img src="${src}" alt="thumb ${i+1}"></button>`).join('');
        thumbs.addEventListener('click', (e)=>{
          const btn = e.target.closest('button.thumb'); if(!btn) return;
          const src = btn.getAttribute('data-src'); if(!src) return;
          mainImg.src = src;
          thumbs.querySelectorAll('button.thumb').forEach(b=> b.classList.remove('active'));
          btn.classList.add('active');
        });
      }
    }catch(err){ console.warn('thumbs error', err); }
      return;
    }

    const tag = (p.animalTag || '').toLowerCase();
    const displayAnimal = titleCaseAnimal(tag);
    const insight = INSIGHTS[tag] || '';

    const heroImg = (p.imgs && p.imgs[0]) ? p.imgs[0] : 'assets/placeholder.jpg';

    // Contenido, sin botones locales de "Inicio" o "Volver test" (se usa solo la navbar de arriba)
    root.innerHTML = template(p);
    try{
      const thumbs = document.querySelector('.result-thumbs');
      const mainImg = document.getElementById('mainResultImg');
      if(thumbs && mainImg && Array.isArray(p.imgs)){
        thumbs.innerHTML = p.imgs.map((src,i)=> `<button class="thumb${i===0?' active':''}" data-src="${src}" aria-label="Vista ${i+1}"><img src="${src}" alt="thumb ${i+1}"></button>`).join('');
        thumbs.addEventListener('click', (e)=>{
          const btn = e.target.closest('button.thumb'); if(!btn) return;
          const src = btn.getAttribute('data-src'); if(!src) return;
          mainImg.src = src;
          thumbs.querySelectorAll('button.thumb').forEach(b=> b.classList.remove('active'));
          btn.classList.add('active');
        });
      }
    }catch(err){ console.warn('thumbs error', err); }
  }

  
  function pill(text){ return `<span class="trait">${text}</span>`; }
  function suggestGrid(currentId){
    const list = (window.productos||[]).filter(x=> x.id!==currentId);
    return list.map(p => `
      <article class="card-prod" data-id="${p.id}" onclick="location.href='product.html?id=${p.id}'">
        <img src="${p.imgs[0]}" alt="${p.nombre}">
        <div class="card-body">
          <span class="badge">${p.animalTag}</span>
          <div class="card-title">${p.nombre}</div>
          <div class="card-desc">${p.animal}</div>
          <div class="price">$${p.precio.toFixed(2)}</div>
          <div class="row">
            <button class="btn" onclick="event.stopPropagation(); addToCart('${p.id}',1,false)">Agregar al carrito</button>
            <button class="btn btn-dark" onclick="event.stopPropagation(); buyNow('${p.id}')">Comprar ahora</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* safe-template */
function template(p){
    p = p || { imgs: ['img/placeholder.jpg'], nombre:'Selecciona un animal', animalTag:'', precio:0 };

    const tag = (p.animalTag||'').toLowerCase();
    const info = ANIMAL_INFO[tag] || { legend:'', traits:[] };
    const traits = (info.traits||[]).map(t => `<span class="pill">${t}</span>`).join('');
    return `
      <section class="result-hero">
        <div class="result-card">
          <div class="result-layout">
            <div class="result-media">
              <img src="${p.imgs[0]}" alt="${p.nombre}">
            </div>
            <div class="result-details">
              <div class="result-title">Tu animal es</div>
              <h1 class="animal-name">${(p.animalTag||p.nombre).toUpperCase()}</h1>
              <div class="result-traits">${traits}</div>
              <p class="result-legend">${info.legend||''}</p>
              <div class="result-actions">
                <button class="btn" onclick="buyNow('${p.id}')">Comprar ahora</button>
                <button class="btn secondary" onclick="addToCart('${p.id}',1,false)">Agregar al carrito</button>
              </div>
            </div>
          </div>
        </div>
        <section class="explore-more">
          <h3 style="color:#fff; margin-bottom:8px; padding-left:6px;">Explora más animales</h3>
          <div class="explore-strip">${suggestStrip(p.id)}</div>
        </section>
      </section>
    `;
  }

  document.addEventListener('DOMContentLoaded', render);
})();

  function suggestStrip(currentId){
    const list = (window.productos||[]).filter(x=> x.id!==currentId);
    return list.map(p => `
      <div class="mini-card" onclick="location.href='product.html?id=${p.id}'" role="button" tabindex="0">
        <img src="${p.imgs[0]}" alt="${p.nombre}">
        <div class="t">${p.nombre}</div>
      </div>
    `).join('');
  }

// wheel-explore: prevent page scroll when hovering the explore strip
document.addEventListener('DOMContentLoaded', () => {
  const strip = document.querySelector('.carousel-track.explore-strip') || document.querySelector('.explore-strip');
  if(!strip) return;
  strip.addEventListener('wheel', (e) => {
    const max = strip.scrollWidth - strip.clientWidth;
    if(max <= 0) return;
    e.preventDefault();
    strip.scrollBy({ left: (e.deltaY || e.deltaX), behavior: 'auto' });
  }, { passive:false });
});
