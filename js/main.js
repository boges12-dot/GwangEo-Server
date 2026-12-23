const toggle = document.querySelector('.menu-toggle');
if (toggle) {
  toggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));
}

// 아이템/세트 카드 클릭 시 상세 옵션 펼침
function setupClickableCards() {
  const cards = document.querySelectorAll('.item-info-card, .set-item-card');
  cards.forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');

    const toggleCard = () => {
      const isOpen = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(isOpen));
    };

    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard();
      }
    });
  });
}

setupClickableCards();

;(()=>{
 const header=document.querySelector('.site-header'),btn=header?.querySelector('.menu-toggle');
 if(!header)return;
 const opened=()=>document.body.classList.contains('menu-open');
 function measure(){
  if(!opened())document.documentElement.style.setProperty('--gw-header',Math.ceil(header.getBoundingClientRect().height)+'px');
  if(btn){btn.setAttribute('aria-expanded',String(opened()));btn.setAttribute('aria-label',opened()?'메뉴 닫기':'메뉴 열기')}
 }
 measure();new ResizeObserver(measure).observe(header);
 function closeMenu(){document.body.classList.remove('menu-open');measure()}
 header.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();else measure()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened()){closeMenu();btn?.focus()}});
 function position(){
  const dest=document.getElementById(location.hash.slice(1));
  if(!dest?.matches('.gh-dungeon,.boss-drop-details,.class-item-card,#find'))return;
  measure();
  requestAnimationFrame(()=>dest.scrollIntoView({block:'start',behavior:'instant'}));
 }
 window.addEventListener('pageshow',e=>{if(!e.persisted)position()});
 window.addEventListener('hashchange',position);
})();
