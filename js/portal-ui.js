(()=>{
 const tabs=document.querySelector('#newsTabs'),panel=document.querySelector('#newsBody')
 if(tabs){
 const items={update:panel.innerHTML,notice:'<p>현재 게시된 운영 공지가 없습니다.</p><a href="pages/notice.html">공지사항 보기 →</a>',event:'<p>현재 등록된 이벤트가 없습니다.</p><a href="pages/event.html">이벤트 보기 →</a>'}
 tabs.onclick=e=>{const b=e.target.closest('button');if(!b)return
 for(const a of tabs.children)a.setAttribute('aria-pressed',String(a===b))
 panel.innerHTML=items[b.dataset.n]}
 }
 const button=document.querySelector('.menu-toggle')
 if(button)document.addEventListener('click',e=>{if(document.body.classList.contains('menu-open')&&!e.target.closest('.site-header'))button.click()})
})();
