(() => {
'use strict';
const hints={
  'zh-Hans':['长按这里','长按饭碗！'],
  en:['Hold here','Hold the bowl!'],
  ja:['長押し','お茶碗を長押し']
};
window.bowlGesture=(target,language,success)=>{
  const stage=document.querySelector('.stage');
  let active,big,swallow=false;
  // A touch click may land on another badge if the pressed bowl has disappeared.
  document.addEventListener('pointerdown',()=>{swallow=false},true);
  document.addEventListener('click',e=>{
    if(swallow && e.detail>0){swallow=false;e.preventDefault();e.stopImmediatePropagation()}
  },true);
  function discard(allowTap=false){
    if(!active)return;
    const prev=active;active=null;
    swallow=prev.id!=null&&!allowTap;
    clearTimeout(prev.timer);prev.silence?.();
    prev.wrap.classList.remove('holding');
    if(prev.id!=null && prev.hit.hasPointerCapture(prev.id))prev.hit.releasePointerCapture(prev.id);
  }
  function reset(){discard();big?.remove();big=null}
  function attach(parent,card){
    const [short,tip]=hints[language()];
    const wrap=document.createElement(card?'span':'div');
    wrap.className='bowl-guide';
    wrap.style.setProperty('--hold',target.hold.seconds+'s');
    const hit=document.createElement(card?'span':'button');
    hit.className='bowl-hit';
    const hint=document.createElement('span');
    hint.className='bowl-note';hint.setAttribute('aria-hidden','true');
    const curve=card?'M84 16Q96 40 70 55M73 44 69 56 81 55':'M80 49Q78 9 9 14M22 4 7 14Q14 23 23 24';
    const box=card?'0 0 100 100':'0 0 85 55';
    hint.innerHTML='<span></span><svg viewBox="'+box+'" aria-hidden="true"><path d="'+curve+'"/><path d="'+curve+'"/></svg>';
    hint.firstChild.textContent=card?short:tip;
    hint.firstChild.dataset.compact=short;
    if(card){
      card.setAttribute('aria-label',card.getAttribute('aria-label')+' · '+tip);
    }else{
      hit.type='button';hit.setAttribute('aria-label',tip);
    }
    wrap.append(hint,hit);parent.append(wrap);
    const control=card||hit;
    function complete(){
      if(active?.hit!==hit)return;
      discard();success(card);
    }
    function start(id,began=performance.now()){
      if(active||document.hidden)return;
      const hold={hit,wrap,id,began};
      active=hold;
      wrap.classList.add('holding');
      if(id!=null)hit.setPointerCapture(id);
      hold.timer=setTimeout(complete,target.hold.seconds*1000);
      hold.silence=window.chargeBowl(target,language());
    }
    function lift(id,now=performance.now()){
      if(active?.hit!==hit||active.id!==id)return;
      const elapsed=now-active.began;
      if(elapsed>=target.hold.seconds*1000)return complete();
      const tap=elapsed<310;
      discard(tap);
      if(tap&&id===null&&card)card.click();
    }
    function abort(){if(active?.hit===hit)discard()}
    hit.oncontextmenu=e=>e.preventDefault();
    hit.onpointerdown=e=>{
      if(e.isPrimary&&e.button===0){e.preventDefault();start(e.pointerId,e.timeStamp)}
    };
    hit.onpointermove=e=>{
      if(active?.hit!==hit||active.id!==e.pointerId)return;
      const rect=hit.getBoundingClientRect();
      const x=2*(e.clientX-rect.left)/rect.width-1,y=2*(e.clientY-rect.top)/rect.height-1;
      if(x*x+y*y>1.18)abort();
    };
    hit.onpointerup=e=>lift(e.pointerId,e.timeStamp);
    hit.onpointercancel=hit.onlostpointercapture=abort;
    if(!card)hit.addEventListener('click',e=>{if(e.detail===0)success(null)});
    control.addEventListener('keydown',e=>{
      if(e.key===' '||(!card&&e.key==='Enter')){
        e.preventDefault();if(!e.repeat)start(null);
      }
    });
    control.addEventListener('keyup',e=>{
      if(e.key===' '||(!card&&e.key==='Enter')){e.preventDefault();lift(null)}
    });
    control.addEventListener('blur',()=>{if(active?.id===null)abort()});
    return wrap;
  }
  for(const type of ['blur','resize'])window.addEventListener(type,()=>discard());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)discard()});
  return {
    reset,
    onCard:card=>attach(card.querySelector('.medal'),card),
    onStage:()=>{big=attach(stage,null)}
  };
};
})();
