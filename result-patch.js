
// result-patch.js — render robust result when result.js falla o datos faltan
(function(){
  function titleCase(s){ return (s||'').toString().split(/[-_\s]+/).map(w=> w.charAt(0).toUpperCase()+w.slice(1)).join(' '); }
  function findProduct(){
    const url = new URL(location.href);
    const id = url.searchParams.get('id');
    const animal = url.searchParams.get('animal');
    const list = window.productos || [];
    if(id){
      const p = list.find(x=> x.id===id); if(p) return p;
    }
    if(animal){
      const p = list.find(x=> (x.animalTag||'').toLowerCase()===animal.toLowerCase()); if(p) return p;
    }
    try{
      const saved = JSON.parse(localStorage.getItem('quizResult')||'{}');
      if(saved && saved.id){ const p = list.find(x=> x.id===saved.id); if(p) return p; }
      if(saved && saved.animal){ const p = list.find(x=> (x.animalTag||'').toLowerCase()===String(saved.animal).toLowerCase()); if(p) return p; }
    }catch(e){}
    return list[0] || null;
  }
  function getInfo(p){
    const map = {
      serpiente: { legend: 'La serpiente representa transformación, estrategia y autocontrol. Personas que piensan antes de actuar, leen bien a los demás y avanzan con precisión.', traits:['Transformación','Estrategia','Autocontrol'] },
      doberman:  { legend: 'El dóberman simboliza lealtad, enfoque y determinación. Personalidad protectora que cuida su círculo y cumple lo que promete.', traits:['Lealtad','Enfoque','Determinación'] },
      cienpies:  { legend: 'El ciempiés evoca resiliencia y movimiento constante. Da pequeños pasos que, juntos, te llevan lejos.', traits:['Resiliencia','Movimiento','Adaptabilidad'] },
      tigre:     { legend: 'El tigre encarna coraje, ambición y energía. Va por lo que quiere con autoridad y presencia.', traits:['Coraje','Ambición','Energía'] },
      oso:       { legend: 'El oso significa poder tranquilo y equilibrio. Sabe cuándo actuar y cuándo observar.', traits:['Poder','Equilibrio','Introspección'] }
    };
    const t = (p && p.animalTag && map[p.animalTag]) ? map[p.animalTag] : null;
    let traits = [];
    if(t){ traits = t.traits; }
    else if(p && p.animal){ traits = p.animal.split('•').map(s=> s.trim()).filter(Boolean).slice(0,3); }
    const legend = t ? t.legend : (p && p.desc ? p.desc : '');
    return { traits, legend };
  }
  function render(){
    const root = document.getElementById('result-page');
    if(!root) return;
    const p = findProduct();
    if(!p){
      root.innerHTML = '<div class="result-card"><p>No hay resultado para mostrar. Realiza el <a href="test.html">test</a>.</p></div>';
      return;
    }
    const info = getInfo(p);
    const traits = info.traits.map(x=> '<span class="trait">'+x+'</span>').join('');
    const title = 'Tu animal es: ' + titleCase(p.animalTag||p.nombre||'');
    const thumbs = (Array.isArray(p.imgs)?p.imgs:[p.imgs]).filter(Boolean);
    const main = thumbs[0] || '';

    root.innerHTML = [
  '<section class="result-hero">',
'<div class="result-card">',
      '  <div class="result-layout">',
      '    <div class="result-media">',
      '      <img id="mainResultImg" src="'+main+'" alt="'+(p.nombre||'')+'">',
      '      <div class="result-thumbs">',
      thumbs.map((src,i)=> '<button class="thumb'+(i===0?' active':'')+'" data-src="'+src+'"><img src="'+src+'" alt="vista '+(i+1)+'"></button>').join(''),
      '      </div>',
      '    </div>',
      '    <div class="result-info">',
      '      <div class="result-title">'+title+'</div>',
      '      <div class="traits">'+traits+'</div>',
      '      <p class="legend">'+(info.legend||'')+'</p>',
      '      <div class="actions">',
      '        <a class="btn" href="product.html?id='+p.id+'&from=result">Comprar ahora</a>',
      '        <button class="btn ghost" onclick="addToCart(\''+p.id+'\')">Agregar al carrito</button>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',
      '<section class="explore-more">',
      '  <h3>Explora más animales</h3>',
      '  <div class="explore-strip">',
      (window.productos||[]).filter(x=> x.id!==p.id).map(q=> (
        '<article class="explore-card" onclick="location.href=\'product.html?id='+q.id+'&from=result\'">'
        +'<img src="'+(q.imgs&&q.imgs[0]||'')+'" alt="'+(q.nombre||'')+'">'
        +'<div class="name">'+(q.nombre||'')+'</div>'
        +'</article>'
      )).join(''),
      '  </div>',
      '</section>',
  '</section>'
].join('\n');
// thumbs click
    const zone = root.querySelector('.result-thumbs');
    const mainImg = document.getElementById('mainResultImg');
    if(zone && mainImg){
      zone.addEventListener('click', (e)=>{
        const btn = e.target.closest('button.thumb'); if(!btn) return;
        const src = btn.getAttribute('data-src'); if(!src) return;
        mainImg.src = src;
        zone.querySelectorAll('button.thumb').forEach(b=> b.classList.remove('active'));
        btn.classList.add('active');
      }, { passive:true });
    }
    // explore horizontal wheel only
    const strip = root.querySelector('.explore-strip');
    if(strip){
      strip.addEventListener('wheel', (e)=>{
        const max = strip.scrollWidth - strip.clientWidth;
        if(max<=0) return;
        e.preventDefault();
        strip.scrollBy({ left: (e.deltaY||e.deltaX), behavior:'auto' });
      }, { passive:false });
    }
  }
  document.addEventListener('DOMContentLoaded', render);
})();
