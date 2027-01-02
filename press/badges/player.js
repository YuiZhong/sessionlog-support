(() => {
'use strict';
const modal=document.getElementById('theater'),screen=document.getElementById('screen');
const spinner=document.getElementById('loader'),fallback=document.getElementById('fallback');
const resources=new Map(),clips=new Map();
let ctx,current;
const wide=matchMedia('(min-aspect-ratio: 106/100)');
function layout(){modal.classList.toggle('wide',wide.matches)}
function size(){
  layout();
  if(current?.ready)current.motor.resize(wide.matches,0,0);
}
wide.addEventListener('change',size);

// Only data envelopes from the local catalog are accepted. A failed request can be retried.
const awaiting=new Map();
window.galleryPart=(key,data)=>awaiting.get(key)?.(data);
function get(key){
  if(resources.has(key))return resources.get(key);
  const result=new Promise((ok,fail)=>{
    if(!/^[0-9a-f]{16}$/.test(key))return fail(Error('Invalid resource'));
    const tag=document.createElement('script');
    const t=setTimeout(()=>finish(),16000);
    function finish(bytes){
      clearTimeout(t);tag.remove();awaiting.delete(key);
      if(bytes)ok(bytes);else {resources.delete(key);fail(Error('Resource unavailable'))}
    }
    tag.onerror=()=>finish();
    awaiting.set(key,finish);
    tag.src='media/'+key+'.js';
    document.head.append(tag);
  });
  resources.set(key,result);
  return result;
}
function clip(id){
  if(!clips.has(id)){
    const data=get(id).then(raw=>{
      const b=atob(raw),buf=new Uint8Array(b.length);
      for(let i=0;i<b.length;i++)buf[i]=b.charCodeAt(i);
      return ctx.decodeAudioData(buf.buffer);
    }).catch(error=>{clips.delete(id);throw error});
    clips.set(id,data);
    if(clips.size>12)clips.delete(clips.keys().next().value);
  }
  return clips.get(id);
}
function assets(b){
  return Promise.all(Object.entries(b.sources).map(async ([name,[type,key]])=>
    [name,'data:'+type+';base64,'+await get(key)])).then(Object.fromEntries);
}
function cue(b,lang){return b.tracks[lang]??b.tracks.default}
function connect(buffer,dest,start,skip=0){
  const node=ctx.createBufferSource();
  node.buffer=buffer;node.connect(dest);node.start(start,skip);
  return node;
}
function silence(nodes){
  for(const n of nodes){n.stop();n.disconnect()}
}
// Start only the pre-impact stem on contact. Use the actual hold clock even
// when the first audio request was slow. Never play stale clips after lift.
window.chargeBowl=(target,lang)=>{
  const [,tracks]=cue(target,lang);
  const start=performance.now(),nodes=[],owner=current;
  let stopped=false;
  const duck=value=>{
    if(owner?.gain && owner===current)
      owner.gain.gain.setTargetAtTime(value,ctx.currentTime,.035);
  };
  ctx ||= new (window.AudioContext||window.webkitAudioContext)();
  const resume=ctx.resume();
  duck(.12);
  for(const [,key] of Object.values(target.sources))get(key).catch(()=>{});
  for(const [key,frame] of tracks){
    Promise.all([resume,clip(key)]).then(([,buffer])=>{
      const elapsed=(performance.now()-start)/1000;
      if(stopped||elapsed>=target.hold.seconds||frame>=target.hold.seconds*48000)return;
      const lead=frame/48000-elapsed;
      if(-lead<buffer.duration)nodes.push(connect(buffer,ctx.destination,ctx.currentTime+Math.max(0,lead),Math.max(0,-lead)));
    }).catch(()=>{});
  }
  return ()=>{stopped=true;silence(nodes);duck(1)};
};
// Some mobile browsers only grant audio on the first touch *end*. A long
// press on a cold gallery may have queued a resume before that point.
document.addEventListener('touchend',()=>{
  if(current && ctx?.state==='suspended')ctx.resume().catch(()=>{});
},{passive:true});
function cancel(){
  if(!current)return;
  cancelAnimationFrame(current.frame);
  clearTimeout(current.next);clearTimeout(current.loading);
  silence(current.sounds);current.gain?.disconnect();
  current.motor?.end();
  current=null;
}
function stop(){
  cancel();
  screen.replaceChildren();spinner.hidden=true;fallback.hidden=true;
  if(ctx?.state==='running')ctx.suspend().catch(()=>{});
}
async function play(b,lang,next,onFailure,{held=false,onSettled}={}){
  const prior=held?screen.querySelector('canvas'):null;
  const offset=held?b.hold.seconds:0;
  cancel();layout();
  spinner.hidden=true;fallback.hidden=true;if(!prior)screen.replaceChildren();
  const turn={sounds:[]};current=turn;
  const [duration,tracks]=cue(b,lang);
  turn.loading=setTimeout(()=>{if(turn===current)spinner.hidden=false},210);
  const fail=()=>{
    if(turn!==current)return;
    stop();onFailure();
  };
  try{
    // Unlock Web Audio during the user gesture. Images and all stems must be
    // ready before the clock starts, including the localized error in Japanese.
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    const resumed=ctx.resume();
    const canvas=document.createElement('canvas');
    if(prior)canvas.held=prior;
    // Keep the browser's audio unlock synchronous, then load the font alongside assets.
    const typeReady=lang==='en' && document.fonts
      ? document.fonts.load('900 24px Nunito', 'That’s').catch(()=>{})
      : null;
    const paint=Promise.all([assets(b),typeReady]).then(async ([data])=>{
      if(turn!==current)return;
      turn.motor=window.createStage(canvas,data);
      await turn.motor.ready(b.id,lang,b.words[lang].occasion||0,wide.matches,offset,0,0);
    });
    const pending=tracks.filter(([,frame])=>frame>=offset*48000);
    const [stems]=await Promise.all([
      Promise.all(pending.map(([key])=>clip(key))),paint,resumed
    ]);
    if(turn!==current)return;
    clearTimeout(turn.loading);spinner.hidden=true;
    turn.ready=true;size();screen.replaceChildren(canvas);
    const origin=ctx.currentTime+(held ? .012 : .048)-offset;
    turn.gain=ctx.createGain();
    turn.gain.connect(ctx.destination);
    for(const [i,buffer] of stems.entries()){
      turn.sounds.push(connect(buffer,turn.gain,origin+pending[i][1]/48000));
    }
    function draw(){
      if(turn!==current)return;
      const t=Math.min(duration,Math.max(offset,ctx.currentTime-origin));
      try{turn.motor.draw(t)}catch{return fail()}
      if(onSettled && t>=1.75){onSettled();onSettled=null}
      if(canvas.held && t>2.35)canvas.held=null;
      if(t<duration)turn.frame=requestAnimationFrame(draw);
    }
    draw();
    if(!navigator.connection?.saveData){
      turn.next=setTimeout(()=>{
        if(turn!==current||document.hidden)return;
        const ids=[...Object.values(next.sources).map(a=>a[1]),...cue(next,lang)[1].map(a=>a[0])];
        for(const id of ids)get(id).catch(()=>{});
      },1300);
    }
  }catch{fail()}
}
document.addEventListener('visibilitychange',()=>{
  if(!ctx||!current)return;
  (document.hidden?ctx.suspend():ctx.resume()).catch(()=>{});
});
window.stopBadge=stop;
window.playBadge=play;
})();
