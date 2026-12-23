(()=>{
'use strict'
const {gear,roles,codes,dolls,sets,drops}=window.gwang
const $=s=>document.querySelector(s),app=$('#gwApp'),params=new URLSearchParams(location.search)
const norm=s=>s.replace(/\s/g,'').toLowerCase()
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const opt=(v,t,sel)=>'<option value="'+esc(v)+'" '+(String(sel)===String(v)?'selected':'')+'>'+esc(t)+'</option>'
const pick=(id,label,rows)=>'<label>'+label+'<select id="'+id+'">'+rows+'</select></label>'
const badge=t=>'<span class="gwTag">'+esc(t)+'</span>'
const portrait=i=>'<img src="'+i.img+'" alt="" width="52" height="52">'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const link=(url,n)=>'<a href="'+url+'">'+esc(n)+' ↗</a>'
const sign=n=>n>0?'+'+n:''+n
const unit=k=>/치명타|스턴|경험치/.test(k)?'%':''
const lines=v=>Object.entries(v).map(([k,n])=>k+' '+sign(n)+unit(k)).join(' · ')
const lookup=new Map(),locations=new Map()
for(const [kind,name,url,list] of drops)for(const n of list){
 const k=norm(n)
 if(!locations.has(k))locations.set(k,[])
 locations.get(k).push({kind,name,url})
 if(!lookup.has(k))lookup.set(k,{n,s:kind})
}
function places(n){
 const hits=locations.get(norm(n))||[]
 return hits.length?'<div class="gwSources">'+hits.map(x=>link(x.url,x.kind+' · '+x.name)).join('')+'</div>':'<p>홈페이지 드롭 목록에 등록된 획득처가 없습니다.</p>'
}
function detail(i,c){
 if(i.v){
 const role=c!==''&&i.links[c]?c:Object.keys(i.links)[0]
 const set=i.set!=='0'?'<p>'+sets[i.set][0]+' 5부위 · '+lines(sets[i.set][1])+'</p>':''
 return '<p>'+Object.keys(i.links).map(r=>roles[r]).join(' · ')+'　'+i.s+(i.s==='무기'?i.two?' / 양손':' / 한손':'')+'</p><p>'+lines(i.v)+'</p><p>안전 +'+i.safe+'　최대 +'+i.max+(i.cast?'　발동 마법 '+i.cast:'')+'</p>'+set+'<div class="gwSources">'+link(i.links[role],'장비 상세')+link('simulator.html?c='+role+'&item='+gear.indexOf(i),'시뮬레이터에 착용')+'</div>'
 }
 const doll=dolls.find(d=>norm('마법인형:'+d.n)===norm(i.n))
 return doll?'<p>'+doll.op+'</p>'+link(doll.url,doll.grade+' 인형 정보'):''
}
if(app?.dataset.page==='search'){
 const all=[...gear,...[...lookup].filter(([k])=>!gear.some(g=>norm(g.n)===k)).map(([k,x])=>x)]
 app.innerHTML='<div class="gwFilters"><label>이름 또는 발동 마법<input id="gwQuery" type="search" placeholder="예) 에이션트, 엠파이어, (축)"></label>'+pick('gwRole','착용 클래스',opt('','전체','')+seq(5,i=>opt(i,roles[i],'')))+pick('gwSlot','장비 부위',opt('','전체','')+['장비 전체',...new Set(gear.map(i=>i.s)),'기타 드롭'].map(x=>opt(x,x,'')).join(''))+'<button class="gwBtn" id="reset">초기화</button></div><p role="status" id="gwCount"></p><section class="gwCatalog" id="gwHits"></section>'
 const q=$('#gwQuery'),r=$('#gwRole'),s=$('#gwSlot')
 q.value=params.get('q')||''
 function render(){
 const rows=all.filter(i=>(!q.value||norm(i.n+' '+(i.cast||'')).includes(norm(q.value)))&&(!r.value||i.links?.[r.value])&&(!s.value||(s.value==='기타 드롭'?!i.v:s.value==='장비 전체'?!!i.v:i.s===s.value)))
 rows.sort((a,b)=>Number(norm(b.n)===norm(q.value))-Number(norm(a.n)===norm(q.value)))
 $('#gwCount').textContent=rows.length?'검색 결과 '+rows.length+'건 · 항목을 펼치면 옵션과 획득처를 볼 수 있습니다.':'일치하는 항목이 없습니다. 필터를 초기화하거나 이름을 줄여 보세요.'
 $('#gwHits').innerHTML=rows.map(i=>'<details '+(rows.length===1||norm(q.value)===norm(i.n)?'open':'')+'><summary>'+(i.img?portrait(i):'<span class="gwOther">'+(i.n.startsWith('(축)')?'축':'◆')+'</span>')+'<span><small>'+(i.v?i.s:'드롭')+' · 획득처 '+(locations.get(norm(i.n))||[]).length+'곳</small>'+i.n+'</span></summary><div>'+detail(i,r.value)+'<h3>획득처</h3>'+places(i.n)+'</div></details>').join('')
 }
 q.oninput=r.onchange=s.onchange=render
 $('#reset').onclick=()=>{q.value=r.value=s.value='';render();q.focus()};render()
}
if(app?.dataset.page!=='sim')return
const slots=['무기','투구','갑옷','망토','장갑','부츠','티셔츠','방패·가더','목걸이','벨트','귀걸이','반지 1','반지 2']
const slot=i=>i.s==='가더'||i.s==='방패'?7:i.s==='반지'?11:slots.indexOf(i.s)
let role=Number(params.get('c'))||0,tier=Number(params.get('t'))||1
if(!roles[role])role=0
if(![1,2,3].includes(tier))tier=1
let wear=[],doll=-1,baseline=null
const fits=(i,j)=>i.links[role]&&(slot(i)===(j===12?11:j))&&!(i.s==='방패'&&wear[0]?.i?.two)
function preset(){
 wear=[]
 const ring=['용사','용사','체력','지혜','용사'][role]
 slots.forEach((s,j)=>{
 let options=gear.filter(i=>fits(i,j)&&i.tier[role]<=tier).sort((a,b)=>b.tier[role]-a.tier[role])
 let i=options[0]
 if(j===7&&role===0)i=options.find(o=>o.s==='방패')||i
 if(j===10&&tier>1)i=options.find(o=>o.n.includes(['붉은빛','붉은빛','검은빛','보랏빛','검은빛'][role]))||i
 if(j===11)i=options.find(o=>o.tier[role]===1)||i
 if(j===12&&tier>1)i=options.find(o=>o.n.includes(ring))||i
 wear.push({i,en:0})
 })
 doll=-1
}
function sum(){
 const stats={},counts={}
 function add(v){for(const [k,n]of Object.entries(v))stats[k]=(stats[k]||0)+n}
 wear.forEach(({i,en})=>{if(!i)return;add(i.v)
 if(i.s==='무기')add({'명중':en,'추가 대미지':en});else add({AC:-en})
 if(i.set!=='0')counts[i.set]=(counts[i.set]||0)+1})
 for(const [id,n]of Object.entries(counts))if(n===5)add(sets[id][1])
 if(dolls[doll])add(dolls[doll].v)
 return {stats,counts}
}
function result(){
 const {stats,counts}=sum(),d=dolls[doll],prev=baseline?.stats||{}
 const keys=[...new Set(['AC','HP','MP','MR','명중','추가 대미지',...Object.keys(stats),...Object.keys(prev)])]
 $('#gwResult').innerHTML='<small>장비 '+wear.filter(x=>x.i).length+' / 13 · '+roles[role]+'</small><h2>착용 옵션 합계</h2>'+
 (Object.keys(counts).length?Object.entries(counts).map(([id,n])=>'<div class="gwBonus">'+sets[id][0]+' '+n+'/5'+(n===5?' 적용<br>'+lines(sets[id][1]):' · 미완성')+'</div>').join(''):'<p>활성 세트 없음</p>')+
 (wear[0].i?.cast?'<p>발동 마법 · '+wear[0].i.cast+'</p>':'')+
 (d?'<p>인형 · '+d.n+'<br>'+d.op+'</p>':'')+
 (baseline?'<p>비교 기준 · '+baseline.label+'<br>오른쪽 수치는 기준 대비 차이입니다.</p>':'')+
 '<dl>'+keys.map(k=>{const v=stats[k]||0,delta=v-(prev[k]||0);return '<div><dt>'+k+'</dt><dd>'+sign(v)+unit(k)+(baseline?'<em>'+sign(delta)+unit(k)+'</em>':'')+'</dd></div>'}).join('')+'</dl>'
}
function draw(){
 $('#gwWear').innerHTML=wear.map(({i,en},j)=>'<div class="gwRow">'+(i?portrait(i):'<span class="gwOther">–</span>')+'<label>'+slots[j]+'<select aria-label="'+slots[j]+'" data-slot="'+j+'">'+opt(-1,'비우기',i?gear.indexOf(i):-1)+gear.map((g,k)=>fits(g,j)?opt(k,g.n,gear.indexOf(i)):'').join('')+'</select></label><label>강화<select aria-label="'+slots[j]+' 강화" data-en="'+j+'" '+(i?'':'disabled')+'>'+seq((i?.max||0)+1,k=>opt(k,'+'+k,en))+'</select></label>'+(i?'<a href="catalog.html?q='+encodeURIComponent(i.n)+'">획득처</a>':'')+'</div>').join('')+
 '<div class="gwRow">'+(dolls[doll]?portrait(dolls[doll]):'<span class="gwOther">–</span>')+'<label class="gwDoll">마법인형<select id="gwDoll">'+opt(-1,'선택 안 함',doll)+dolls.map((d,i)=>opt(i,d.grade+' · '+d.n,doll)).join('')+'</select></label></div>'
 result()
}
app.innerHTML='<div class="gwFilters">'+pick('character','클래스',seq(5,j=>opt(j,roles[j],role)))+pick('tier','장비 구성',seq(3,j=>opt(j+1,(j+1)+'차 풀장비',tier)))+'<button class="gwBtn" id="gwReset">기본 구성 복원</button><button class="gwBtn" id="gwBase">비교 기준 저장</button><button class="gwBtn light" id="gwClear">비교 해제</button></div><p>단계 변경 시 장비는 +0으로 다시 구성됩니다. 해당 단계에 없는 부위는 이전 장비를 이어 쓰며 군주는 방패를 우선합니다. 같은 반지 두 개를 선택할 수 있습니다.</p><div class="gwHop"><a href="#gwWear">장비 선택 ↑</a><a href="#gwResult">옵션 합계 ↓</a></div><div class="gwSim"><section id="gwWear"></section><aside id="gwResult" aria-live="polite"></aside></div><p>장비 자체의 옵션 합계입니다. 무기 강화는 명중과 추가 대미지, 방어구·장신구 강화는 AC에 반영됩니다. 세트 5부위 효과와 인형의 고정 수치를 포함하며 캐릭터 기본 능력치, 버프, 조건부 발동 피해는 제외합니다. AC는 낮을수록 방어력이 높습니다.</p>'
preset()
if(params.has('item')){
 const i=gear[Number(params.get('item'))]
 if(i?.links[role]&&slot(i)>=0&&fits(i,slot(i)))wear[slot(i)]={i,en:0}
 if(wear[0]?.i?.two&&wear[7]?.i?.s==='방패')wear[7]={i:undefined,en:0}
}
draw()
$('#character').onchange=$('#tier').onchange=$('#gwReset').onclick=()=>{role=+$('#character').value;tier=+$('#tier').value;preset();draw()}
$('#gwWear').onchange=e=>{
 const s=e.target,k=s.dataset.slot,j=s.dataset.en
 if(k!==undefined){const i=gear[+s.value];if(i&&!fits(i,+k))return;wear[k]={i,en:0};if(wear[0]?.i?.two&&wear[7]?.i?.s==='방패')wear[7]={i:undefined,en:0};draw()}
 else if(j!==undefined){wear[j].en=+s.value;result()}
 else{doll=+s.value;draw()}
}
$('#gwBase').onclick=()=>{baseline={stats:sum().stats,label:roles[role]+' '+tier+'차 구성'};result()}
$('#gwClear').onclick=()=>{baseline=null;result()}
})();
