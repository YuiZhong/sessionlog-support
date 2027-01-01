(() => {
'use strict';
const {items,groups}=window.badgeAlbum;
const strings={
  'zh-Hans':['徽章收藏馆','打开声音，点一枚徽章试试！','特别推荐','语言','关闭','上一枚','重播','下一枚','暂时没能播放，点重播再试一次。'],
  en:['Badge Gallery','Sound on? Tap a badge!','Sessi’s picks','Language','Close','Previous badge','Replay','Next badge','Couldn’t play this one. Tap Replay to try again.'],
  ja:['バッジコレクション','音をオンにして、バッジをタップ！','おすすめ','言語','閉じる','前のバッジ','もう一度','次のバッジ','再生できませんでした。「もう一度」をタップしてください。']
};
const $=id=>document.getElementById(id);
const picker=$('language');
const symbol={career:'career',together:'heart',time:'time',hidden:'secret'};
const featured=['29','08','12'];
const icon=(key,style='icon')=>`<svg class="${style}" aria-hidden="true"><use href="#${key}"/></svg>`;
const face=(b,eager)=>['face-'+b.id,'rim-'+b.tier].map(key=>
  `<img src="art/${key}.webp" alt="" ${eager?'loading="eager"':'loading="lazy"'} decoding="async" draggable="false">`).join('');
function initial(){
  const lang=new URL(location.href).searchParams.get('lang');
  if(Object.hasOwn(strings,lang))return lang;
  for(const l of (navigator.languages?.length?navigator.languages:[navigator.language])){
    const key=l.split('-')[0];
    if(key==='zh')return 'zh-Hans';
    if(key==='ja'||key==='en')return key;
  }
  return 'en';
}
let lang=initial();
const egg=items.find(b=>b.hold);
const bowl=window.bowlGesture(egg,()=>lang,button=>{
  if(button)from=button;
  show(items.indexOf(egg),true);
});
const number=i=>String(i+1).padStart(2,'0');
let current=-1, from=null;
function card(b,pick=false){
  const w=b.words[lang],i=items.indexOf(b);
  const btn=document.createElement('button');
  btn.type='button';
  btn.className=pick?'pick':'item';
  btn.dataset.tier=b.tier;
  btn.dataset.index=i;
  if(!pick)btn.id='badge-'+number(i);
  btn.setAttribute('aria-haspopup','dialog');
  btn.setAttribute('aria-label',number(i)+' · '+w.title+' · '+w.tier);
  btn.innerHTML=`<span class="print"><span class="num">No. ${number(i)}</span>
    ${pick?icon('shine','spark tw1')+icon('shine','spark tw2'):''}
    <span class="medal">${face(b,pick)}</span>
    ${pick?'<span class="play">'+icon('play')+'</span>':''}</span>
    <span class="caption"><span class="name"></span><span class="tier"></span></span>`;
  const name=btn.querySelector('.name');
  const title=w.title.replace(/\n/g,lang==='en'?' ':'');
  const chunks=lang==='zh-Hans'&&title.match(/你知道吗，|这是我|测试时用的|学生名|再见了，|所有的Excel/g);
  if(chunks && chunks.join('')===title){
    const text=document.createElement('span');
    for(const line of chunks){
      const phrase=document.createElement('span');phrase.textContent=line;
      phrase.className='phrase';text.append(phrase);
    }
    name.append(text);
  }else name.textContent=title;
  btn.querySelector('.tier').textContent=w.tier;
  btn.onclick=()=>{from=btn;show(i)};
  if(egg?.hold.source===b.id)bowl.onCard(btn);
  return btn;
}
function render(){
  bowl.reset();
  const t=strings[lang];
  document.documentElement.lang=lang;
  document.title=t[0]+' · SessionLog';
  picker.value=lang;picker.setAttribute('aria-label',t[3]);
  $('chosen').textContent=picker.selectedOptions[0].textContent;
  $('title').alt=t[0];$('title').src='art/title-'+lang+'.svg';
  $('hint').textContent=t[1];$('picks-title').textContent=t[2];
  ['exit','prev','replay','next'].forEach((id,i)=>$(id).setAttribute('aria-label',t[i+4]));
  $('replay').querySelector('span').textContent=t[6];
  $('featured').replaceChildren(...featured.map(id=>card(items.find(b=>b.id===id),true)));
  $('collection').replaceChildren(...Object.entries(groups).map(([k,labels])=>{
    const section=document.createElement('section');
    section.className='group '+k;
    section.innerHTML=`<h2><span>${icon(symbol[k])}<b></b></span></h2><div class="shelf"></div>`;
    section.querySelector('b').textContent=labels[lang];
    section.querySelector('.shelf').append(...items.filter(b=>b.group===k).map(b=>card(b)));
    return section;
  }));
}
picker.addEventListener('change',()=>{
  lang=picker.value;render();
  try {const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u)}catch{}
});
const modal=$('theater');
function show(i,held=false){
  bowl.reset();
  current=(i+items.length)%items.length;
  const b=items[current], w=b.words[lang];
  $('details').textContent=[w.title,w.tier,w.reason,w.quote].join(' · ');
  if(!modal.open)modal.showModal();
  window.playBadge(b,lang,items[(current+1)%items.length],()=>{
    const box=$('fallback');
    box.innerHTML='<span class="medal">'+face(b,true)+'</span><strong></strong><small></small><em></em><p></p>';
    [w.title,w.reason,w.quote,strings[lang][8]].forEach((s,n)=>box.children[n+1].textContent=s);
    box.hidden=false;
  },{held,onSettled:b.id===egg?.hold.source?bowl.onStage:null});
}
function leave(){
  bowl.reset();
  window.stopBadge();
  if(modal.open)modal.close();
  from?.focus({preventScroll:true});
  current=-1;
}
$('exit').onclick=leave;
modal.oncancel=e=>{e.preventDefault();leave()};
// Dragging off the bowl can end on the backdrop. Only dismiss for a real backdrop tap.
let onBackdrop=false;
modal.addEventListener('pointerdown',e=>{onBackdrop=e.target===modal},true);
modal.onclick=e=>{if(onBackdrop&&e.target===modal)leave();onBackdrop=false};
$('prev').onclick=()=>show(current-1);
$('next').onclick=()=>show(current+1);
$('replay').onclick=()=>show(current);
modal.onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='Escape'){e.preventDefault();leave();return}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();if(!e.repeat)show(current+(e.key==='ArrowLeft'?-1:1));
  }
};
render();
})();
