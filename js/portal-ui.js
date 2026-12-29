(()=>{
 const tabs=document.querySelector('#newsTabs');
 const panel=document.querySelector('#newsBody');
 if(tabs&&panel){
  const items={
   notice:{
    label:'공지사항',
    title:'등록된 공지사항이 없습니다.',
    body:'새로운 서버 공지가 등록되면 이곳에서 확인할 수 있습니다.',
    href:'pages/notice.html',
    link:'공지사항 전체 보기 →'
   },
   update:{
    label:'업데이트',
    title:'장비 비교와 획득처 검색',
    body:'클래스와 단계별 추천 구성을 확인하고, 장비와 사냥터·보스의 드롭 정보를 검색할 수 있습니다.',
    href:'pages/update.html',
    link:'업데이트 내용 보기 →'
   },
   event:{
    label:'이벤트',
    title:'주말 이벤트 상인 운영 안내',
    body:'이벤트 상인은 토요일과 일요일에 운영됩니다. 안내된 운영 시간은 일요일 00시 00분이며, 1주차·2주차 판매 아이템과 아데나 가격은 이벤트 페이지에서 확인할 수 있습니다.',
    href:'pages/event.html',
    link:'이벤트 판매 목록 보기 →'
   }
  };
  const render=(key)=>{
   const item=items[key]||items.notice;
   panel.innerHTML='<span class="gwNewsLabel">'+item.label+'</span><h3>'+item.title+'</h3><p>'+item.body+'</p><a href="'+item.href+'">'+item.link+'</a>';
   for(const button of tabs.querySelectorAll('button[data-n]')){
    const active=button.dataset.n===key;
    button.setAttribute('aria-pressed',String(active));
    button.setAttribute('aria-selected',String(active));
    button.tabIndex=active?0:-1;
   }
  };
  tabs.addEventListener('click',(event)=>{
   const button=event.target.closest('button[data-n]');
   if(button&&tabs.contains(button))render(button.dataset.n);
  });
  tabs.addEventListener('keydown',(event)=>{
   const buttons=[...tabs.querySelectorAll('button[data-n]')];
   const current=buttons.indexOf(document.activeElement);
   if(current<0)return;
   let next=current;
   if(event.key==='ArrowRight')next=(current+1)%buttons.length;
   else if(event.key==='ArrowLeft')next=(current-1+buttons.length)%buttons.length;
   else return;
   event.preventDefault();buttons[next].focus();render(buttons[next].dataset.n);
  });
  render('notice');
 }
 const menuButton=document.querySelector('.menu-toggle');
 if(menuButton)document.addEventListener('click',(event)=>{
  if(document.body.classList.contains('menu-open')&&!event.target.closest('.site-header'))menuButton.click();
 });
})();
