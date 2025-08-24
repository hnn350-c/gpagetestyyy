
// Carrusel horizontal para #gridProductos
document.addEventListener('DOMContentLoaded', function(){
  const track = document.querySelector('#gridProductos.carousel-track');
  const wrap = document.querySelector('.carousel-wrap');
  if(!track || !wrap) return;
  const prev = wrap.querySelector('.carousel-btn.prev');
  const next = wrap.querySelector('.carousel-btn.next');

  function cardWidth(){
    const card = track.querySelector('.card-prod');
    if(!card) return 280;
    const style = getComputedStyle(card);
    const gap = 16; // aproximado
    return card.getBoundingClientRect().width + gap;
  }
  function scrollByCards(n){
    track.scrollBy({ left: n * cardWidth(), behavior: 'smooth' });
  }
  if(prev) prev.addEventListener('click', ()=> scrollByCards(-2));
  if(next) next.addEventListener('click', ()=> scrollByCards(2));

  // Desplazamiento con rueda vertical
  track.addEventListener('wheel', (e)=>{
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
      track.scrollBy({ left: e.deltaY, behavior: 'auto' });
    }
  }, {passive:true});
});
