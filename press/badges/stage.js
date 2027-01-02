window.createStage=function(surfaceNode,assetTable){
function centeredLayer(draw,clip=false){
  const cv=document.createElement('canvas');
  cv.width=cv.height=1024;
  const g=cv.getContext('2d');
  g.translate(512,512);
  g.lineCap=g.lineJoin='round';
  if(clip){g.beginPath();g.arc(0,0,384,0,Math.PI*2);g.clip()}
  draw(g);
  return cv;
}
function disk(g,r,color){
  g.fillStyle=color;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.fill();
}

function muscularSessi([art]) {
  const backing=centeredLayer(g=>{
    disk(g,384,'#ffda57');
    g.translate(0,47);
    g.scale(1.25,1.25);
    for(let i=0;i<24;i++) {
      g.rotate(Math.PI/12);
      g.fillStyle=i%2?'#ffb33d':'#fff3a0';
      g.beginPath();g.moveTo(0,0);g.lineTo(-35,-372);g.lineTo(i%3?15:6,-375);g.fill();
    }
  },true);
  const subject=centeredLayer(g=>{
    g.imageSmoothingQuality='high';
    g.drawImage(art,-306,-262,612,612);
  });
  return {subject,backing}
}

function goldRim(){
  const ink='#241d15',gold='#ffcb2d',cream='#fff9cb',pi=Math.PI;
  function gradient(g,colors){
    const p=g.createLinearGradient(-270,-398,255,390);
    colors.forEach(([x,c])=>p.addColorStop(x,c));return p;
  }
  return centeredLayer(g=>{
    g.beginPath();g.arc(0,0,496,0,pi*2);g.clip();
    disk(g,464,ink);disk(g,447,'#b65417');
    g.save();g.translate(0,-9);
    disk(g,436,gradient(g,[[0,'#ffe869'],[.14,'#fff7aa'],[.28,gold],[.54,'#ff981b'],[.79,'#fff086'],[1,'#ff9d14']]));
    g.restore();
    g.save();
    for(let i=0;i<60;i++){
      g.rotate(pi/30);
      g.fillStyle=i%5?'#69310336':'#6931038c';
      g.fillRect(-3,-444,6,i%5?12:20);
    }
    g.restore();
    function arc(r,a,b,c,w){
      g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a*pi,b*pi);g.stroke();
    }
    arc(422,1.01,1.33,cream,18);
    arc(422,1.365,1.396,cream,18);
    arc(425,1.66,1.89,'#ffe46a',12);
    disk(g,392,'#7b3a14');disk(g,382,'#ffe36a');disk(g,368,ink);
    function leaf(x,y,angle,s,bright) {
      g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);
      const p=new Path2D('M0 0 Q-54 -27 -10 -110 Q45 -69 0 0Z');
      g.fillStyle=bright?'#fff394':'#ffca30';g.fill(p);
      g.fillStyle=bright?'#ffbe20':'#ef851b';
      g.fill(new Path2D('M0 0 Q-4 -64 -10 -110 Q45 -69 0 0Z'));
      g.strokeStyle='#60300f';g.lineWidth=10;g.stroke(p);g.restore();
    }
    for(const sign of [1,-1]){
      g.save();g.scale(sign,1);
      arc(409,.538,.998,'#643110',13);
      for(let i=0;i<6;i++){
        const a=.563*pi+i*.204;
        const x=407*Math.cos(a),y=407*Math.sin(a),rot=a-pi;
        leaf(x,y,rot-.51,1.06-i*.021,false);
        leaf(x,y,rot+.38,.87-i*.018,true);
      }
      g.restore();
    }
    function star(x,y,size) {
      g.save();g.translate(x,y);g.scale(size,size);
      const p=new Path2D('M0 -66 Q11 -9 58 0 Q7 10 0 66 Q-10 9 -58 0 Q-9 -10 0 -66Z');
      g.fillStyle='#ffd12a';g.fill(p);g.strokeStyle=ink;g.lineWidth=10;g.stroke(p);
      g.scale(.6,.6);g.fillStyle='#fffde5';g.fill(p);g.restore();
    }
    star(0,417,.92);star(-318,-260,.77);star(293,-286,1.01);
    g.globalCompositeOperation='destination-out';disk(g,352,'#000');
  });
}

const frameKeys=['basic','rare','epic','legend'];
function frameSVG(key) {
  if (!frameKeys.slice(0,3).includes(key)) throw new Error('Unknown SVG rim');
  const source=`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 128 128"><defs>
  <linearGradient id="slb-sky" x1="0" y1="0" x2=".8" y2="1">
    <stop stop-color="#e0fbff"/><stop offset=".34" stop-color="#70dbff"/><stop offset=".67" stop-color="#299cf6"/><stop offset=".85" stop-color="#9ceaff"/><stop offset="1" stop-color="#5684ea"/>
      </linearGradient>
      <linearGradient id="slb-lilac" x1="0" y1="0" x2=".6" y2="1">
    <stop stop-color="#854bdf"/><stop offset=".27" stop-color="#ebc8ff"/><stop offset=".48" stop-color="#cb86ff"/><stop offset=".76" stop-color="#8756ec"/><stop offset="1" stop-color="#da98fa"/>
      </linearGradient>
<g id="slb-gem" stroke-linejoin="round">
    <path d="M0-11L9 0 0 11-9 0z" fill="#c079fc" stroke="#292132" stroke-width="3"/>
    <path d="M0-8L0 0-6.7 0z" fill="#fff7ff"/><path d="M0-8L6.7 0H0z" fill="#ebc5ff"/>
    <path d="M0 0H6.7L0 8z" fill="#7c32cd"/>
      </g>
<clipPath id="slb-ringmask">
    <path clip-rule="evenodd" fill-rule="evenodd" d="M126 64A62 62 0 1 1 2 64A62 62 0 1 1 126 64ZM108 64A44 44 0 1 0 20 64A44 44 0 1 0 108 64Z"/>
  </clipPath>
<g id="slb-base">
    <circle cx="64" cy="64" r="58" fill="#29251e"/>
  </g>
  <g id="slb-basic" clip-path="url(#slb-ringmask)">
    <use href="#slb-base"/>
    <circle cx="64" cy="64" r="54" fill="#e2dac9"/>
    <circle cx="64" cy="62" r="51" fill="#fffdf6"/>
    <circle cx="64" cy="64" r="46" fill="#cfc3ae"/>
  </g>
  <g id="slb-rare" clip-path="url(#slb-ringmask)">
    <use href="#slb-base"/>
    <circle cx="64" cy="64" r="54" fill="url(#slb-sky)"/>
    <path d="M19 41A50 50 0 0 1 57 14M109 84a50 50 0 0 1-17 20" stroke="#f5ffff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="64" cy="64" r="46" fill="#213d53"/>
    <g fill="#eaffff" stroke="#29313b" stroke-width="2.3">
      <circle cx="13.5" cy="64" r="4.5"/><circle cx="114.5" cy="64" r="4.5"/>
    </g>
  </g>
  <g id="slb-epic" clip-path="url(#slb-ringmask)">
    <use href="#slb-base"/>
    <circle cx="64" cy="64" r="54" fill="url(#slb-lilac)"/>
    <path d="M15 44L34 20 37 33M114 46L96 20 92 33M16 83L32 104 38 96M112 87L96 105 88 94" fill="#7042bc" opacity=".72"/>
    <path d="M26 30L43 14 49 23ZM103 29L82 14 80 24ZM18 47L12 73 22 59ZM110 47L116 73 106 59Z" fill="#fbe3ff"/>
    <circle cx="64" cy="64" r="46" fill="#37254a"/>
    <use href="#slb-gem" transform="translate(64 12) scale(.73 .62)"/><use href="#slb-gem" transform="translate(64 116) scale(.73 .62)"/>
  </g>
  </defs>
<use href="#slb-${key}"/></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);
}

function badgeLayer(draw,clip=false) {
  const cv=document.createElement('canvas');
  cv.width=cv.height=1024;
  const g=cv.getContext('2d');
  g.imageSmoothingQuality='high';
  g.lineCap=g.lineJoin='round';
  if(clip){g.beginPath();g.arc(512,512,384,0,2*Math.PI);g.clip()}
  draw(g);
  return cv;
}
function assemble(backing,subject,rim) {
  return badgeLayer(g=>{
    g.save();g.beginPath();g.arc(512,512,384,0,2*Math.PI);g.clip();
    g.drawImage(backing,0,0);g.drawImage(subject,0,0);
    g.restore();g.drawImage(rim,0,0)
  })
}
function mountedSubject(art,size,x,y,detail) {
  return badgeLayer(g=>{
    const scale=size/art.naturalWidth;
    g.translate(512-x*scale,512-y*scale);
    g.scale(scale,scale);g.drawImage(art,0,0);detail?.(g)
  });
}
function hundred(g) {
  g.save();g.translate(403,230);g.rotate(-.035);
  const one=new Path2D('M-151 -45L-115 -68H-84V31H-64V67H-149V31H-126V-20L-151 -8Z');
  const zero=new Path2D();
  zero.ellipse(0,0,50,70,0,0,2*Math.PI);
  zero.moveTo(15,0);zero.ellipse(0,0,15,35,0,0,2*Math.PI);
  for(const [y,c,w] of [[6,'#fff296',12],[0,'#b05a0c',6],[-2,'#693124',0]]){
    for(const [p,x] of [[one,0],[zero,-4],[zero,108]]){
      g.save();g.translate(x,y);g.fillStyle=c;g.fill(p,'evenodd');
      if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
      g.restore()
    }
  }
  g.restore()
}
function clockwork(){
  return badgeLayer(g=>{
    const tau=2*Math.PI;
    const sky=g.createRadialGradient(558,451,60,527,500,390);
    sky.addColorStop(0,'#e39cfc');sky.addColorStop(.41,'#8750d5');
    sky.addColorStop(.75,'#393679');sky.addColorStop(1,'#161833');
    g.fillStyle=sky;g.fillRect(0,0,1024,1024);
    function cog(x,y,r,n,c,angle=0){
      g.save();g.translate(x,y);g.rotate(angle);g.scale(r/100,r/100);
      g.fillStyle=c;g.strokeStyle=c;g.lineWidth=14;
      for(let i=0;i<n;i++){
        g.rotate(tau/n);
        g.beginPath();g.roundRect(-11,-100,22,23,4);g.fill();
      }
      for(const radius of [78,29]){
        g.beginPath();g.arc(0,0,radius,0,tau);g.stroke()
      }
      for(let j=0;j<6;j++){
        g.rotate(tau/6);g.fillRect(-8,30,16,48)
      }
      g.restore();
    }
    cog(701,723,153,16,'#7b69c5',.07);
    cog(570,823,54,10,'#ae88f3',.32);
    cog(255,664,116,13,'#705ab3',.17);
    cog(581,230,93,12,'#a07ee5',-.1);
    cog(475,174,47,9,'#7665c7');
    g.save();g.translate(512,512);
    for(let i=0;i<60;i++){
      g.rotate(tau/60);g.fillStyle=i%5?'#c5c9ff87':'#ffde8d';
      g.fillRect(i%5?-2:-4,-337,i%5?4:8,i%5?10:21)
    }
    g.restore();
    const star=new Path2D('M0 -24Q3 -4 19 0Q3 3 0 24Q-3 3 -19 0Q-3 -3 0 -24Z');
    for(const [x,y,s] of [[257,400,1],[332,633,.84],[548,295,.75],[682,709,1.15],[600,777,.52],[223,443,.5],[217,599,.48],[581,685,.51],[786,591,.59]]){
      g.save();g.translate(x,y);g.scale(s,s);
      g.fillStyle=s>=1?'#ffe66d':'#fff7da';g.fill(star);g.restore();
    }
  },true)
}
function illustration([art,backing],size,x,y,detail){
  const subject=mountedSubject(art,size,x,y,detail);
  return {backing,subject}
}
function studentWave(assets) {
  const [art,room]=assets;
  const backing=badgeLayer(g=>{
    g.drawImage(room,0,0);
    g.beginPath();g.ellipse(403,784,94,14,0,0,Math.PI*2);
    g.fillStyle='#b9624466';g.fill()
  });
  return illustration([art,backing],652,686,632)
}

function painted(image) {
  return badgeLayer(g=>g.drawImage(image,0,0))
}
const rimCache=new Map();
function getRim(tier){
  if(!rimCache.has(tier))rimCache.set(tier,
    tier==='legend'?Promise.resolve(goldRim()):loadArt(frameSVG(tier)).then(painted));
  return rimCache.get(tier)
}
async function prepareBadge(story) {
  const [assets,rim]=await Promise.all([Promise.all(story.assets.map(loadArt)),getRim(story.tier)]);
  const {subject,backing}=story.build(assets);
  return {subject,backing,rim,assets,medal:assemble(backing,subject,rim)}
}

const legend={
  assets:['sessi-08.png'],
  tier:'legend',build:muscularSessi,
  lines:[
    ['获得新成就！','传说','传说中的老师','累计授课 10,000 节','“老师，您这身肌肉是怎么练的？”','“上课的时候经常举例。”','好极了！'],
    ['Achievement unlocked!','Legendary','The Stuff of Legends','Taught 10,000 lessons','“How’d you get those arms?”','“I raise the bar every class.”','Awesome!'],
    ['実績を解除！','レジェンド','伝説の先生','通算10,000コマ教える','「先生、その筋肉、どうやって鍛えたんですか？」','「授業で例を挙げてます。左右10回ずつ」','やった！']
  ]
};

function animation(canvas,artwork,story,origin){
  const g=canvas.getContext('2d',{alpha:false});
  const ink='#22221e',paper='#fffdf6',yellow='#ffda4c',orange='#ff6036';
  const {lines,style}=story;
  const slideEnd=1.30;
  const {medal,subject,rim,backing,assets}=artwork;
  const medalAt=story.motion?.(artwork);
  const shinePoints=story.shinePoints??[[-97,-88,1.38],[101,-74,1.94],[-82,57,3.45],[83,55,3.57]];
  const {sin,cos,PI,exp,pow}=Math, tau=PI*2;
  const clamp=v=>Math.max(0,Math.min(1,v));
  const ramp=(t,a,b)=>clamp((t-a)/(b-a));
  const smooth=(t,a,b)=>{let v=ramp(t,a,b);return v*v*(3-2*v)};
  const out=(t,a,b)=>1-pow(1-ramp(t,a,b),3);
  const pop=(t,a,b)=>{let v=ramp(t,a,b)-1;return 1+2.5*v**3+1.5*v**2};
  const intro=story.intro?.({g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,pop,out,backing},assets,origin);
  const fx={g,group,opacity,sparkle,smooth,out,ink,paper,path};
  function group(x,y,r,s,f){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()}
  function opacity(v,f){if(v<=0)return;g.save();g.globalAlpha*=clamp(v);f();g.restore()}
  function paint(p,c,w=0,stroke=ink){
    if(c){g.fillStyle=c;g.fill(p)}
    if(w){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
  }
  function path(d,...style){paint(new Path2D(d),...style)}
  function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill()}
  function box(x,y,w,h,r,c,b=0,stroke=ink){
    const p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,c,b,stroke)
  }
  function measure(s,size,weight){
    g.save();g.font=weight+' '+size+'px '+font;
    const width=g.measureText(s).width;g.restore();return width
  }
  function text(s,x,y,size,weight,c,slant=0,outline=0){
    g.save();g.translate(x,y);g.transform(1,0,-slant,1,0,0);
    g.font=weight+' '+size+'px '+font;g.textAlign='center';g.textBaseline='middle';
    if(outline){g.lineWidth=outline;g.strokeStyle=c;g.strokeText(s,0,0)}
    g.fillStyle=c;g.fillText(s,0,0);g.restore()
  }
  function sparkle(x,y,size,fill=paper,border=ink,angle=0) {
    if(size<=0)return;
    group(x,y,angle,size/12,()=>path('M0 -15 Q1.8 -1.7 12 0 Q1.8 1.8 0 15 Q-1.8 1.7 -12 0 Q-1.8 -1.7 0 -15Z',fill,border?2:0,border))
  }
  function marks(x,y,r,s,c=orange){
    group(x,y,r,s,()=>path('M0 -4 Q-5 -13 -4 -24 Q-4 -28 2 -27 Q6 -26 4 -21 L2 -4Z M7 -4 L17 -23 Q20 -26 24 -22 Q27 -19 24 -16 L10 -2Z M14 2 L30 -7 Q35 -8 35 -2 Q35 2 30 2 L14 5Z',c))
  }
  let seed=80008;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const bits=Array.from({length:78},(_,i)=>({
    x:(i%2?1:-1)*(62+rand()*455),y:-120-rand()*620,delay:rand()*.26,
    r:rand()*tau,spin:(rand()-.5)*19,s:2+rand()*3.8,
    c:[paper,ink,'#ff6c3e','#ff9e19',paper][i%5]
  }));
  function confetti(t,front){
    for(let i=front?0:1;i<(style?.confetti??bits.length);i+=2){
      const p=bits[i],a=t-.91-p.delay;
      if(a<=0)continue;
      const x=201+p.x*(1-exp(-a*1.85))*.76+13*sin(8*a+p.r),y=308+p.y*a+244*a*a;
      if(y< -15||y>880||x< -16||x>418)continue;
      if(front&&((y>419&&x>26&&x<376)||Math.hypot(x-201,y-293)<120))continue;
      opacity(1-smooth(a,1.33,2.52),()=>group(x,y,p.r+p.spin*a,1,()=>{
        g.scale(.18+.82*Math.abs(sin(a*9+p.r)),1);
        const color=style&&i%3!==0?(i%2?style.light:style.ribbon):p.c;
        if(i%3===0)oval(0,0,p.s,p.s,color);else box(-p.s*.61,-p.s,p.s*1.22,p.s*2.5,1,color)
      }))
    }
  }
  const dots=document.createElement('canvas');dots.width=804;dots.height=1748;
  const d=dots.getContext('2d');d.scale(2,2);
  d.fillStyle='#eb801d6b';d.beginPath();
  for(let i=0;i<126;i++)for(let j=0;j<60;j++){
    let x=j*7+(i%2)*3.5,y=i*7;
    let r=2.95*clamp(1-Math.min(Math.hypot(Math.min(x,402-x)*.83,y)/171,Math.hypot(Math.min(x,402-x),874-y)/120));
    if(r>.22){d.moveTo(x+r,y);d.arc(x,y,r,0,tau)}
  }
  d.fill();
  function backdrop(t,x,y,w,h){
    g.fillStyle=yellow;g.fillRect(x-12,y-12,w+24,h+24);
    const burst=out(t,.91,1.35);
    const cy=canvas.wide?294:401-107*burst;
    const far=Math.hypot(Math.max(201-x,x+w-201),Math.max(cy-y,y+h-cy))+12;
    group(201,cy,.02*t,Math.max(1,far/720),()=>{
      for(let i=0;i<32;i++){
        g.rotate(tau/32);
        g.fillStyle=i%2?'#fff39c':'#ff9a19';
        g.globalAlpha=(i%2?.21:.1)*(.64+burst)+.37*(1-smooth(t,.96,1.54))*burst;
        g.beginPath();g.moveTo(0,0);g.lineTo(-20,-720);g.lineTo(i%3?48:72,-720);g.fill()
      }
    });
    if(w===402&&h===874)g.drawImage(dots,0,0,402,874);
    else for(const side of [0,1])for(const end of [0,1]){
      const dw=201,dh=176;
      g.drawImage(dots,(dots.width-2*dw)*side,(dots.height-2*dh)*end,2*dw,2*dh,
                  x+(w-dw)*side,y+(h-dh)*end,dw,dh)
    }
    const glow=g.createRadialGradient(201,cy,9,201,cy,246);
    glow.addColorStop(0,'#fffbe0');glow.addColorStop(.68,'#fff19588');glow.addColorStop(1,'#fff7d000');
    g.fillStyle=glow;g.fillRect(x-12,y-12,w+24,h+24);
  }
  function charge(t){
    const lift=smooth(t,.14,.49),bend=smooth(t,.38,.78),leap=smooth(t,.75,.99);
    const shake=sin(74*t)*bend*(1-leap);
    const y=389+24*bend-124*leap-7*sin(t*8);
    oval(201,481,53-22*leap,7-4*leap,'#7d411852');
    for(let j=0;j<14;j++){
      const a=j*tau/14+.39,u=(t*1.72+j*.28)%1,r=200-114*u;
      opacity(smooth(t,.26,.6)*sin(PI*u),()=>group(201,y,a,1,()=>{
        path('M-2 -'+r+'l2 -43 2 43Z',j%3?paper:'#ff8234')
      }))
    }
    group(201+shake*2,y,-.05+.053*sin(t*11)+.037*shake,1.52+.27*leap,()=>{
      for(let side of [-1,1]){
        g.save();g.scale(side,1);
        const foot=54-bend*12+14*leap,fx=31+7*bend-17*leap;
        path('M12 29 Q14 46 '+fx+' '+foot,null,5);
        group(fx,foot,.17+.27*leap,1,()=>{
          path('M-11 7Q-10 -5 1 -6Q20 -9 21 8Z','#ff7349',3.4);
          path('M-11 8H21',null,4)
        });
        const elbowX=45+14*lift,elbowY=11+7*lift-50*leap;
        const handX=55-12*lift,handY=18-42*lift-34*leap;
        path('M26 -6 Q'+elbowX+' '+elbowY+' '+(elbowX-1)+' '+(elbowY-3)+' Q'+(elbowX+6)+' '+(handY+16)+' '+handX+' '+handY,null,5);
        group(handX,handY,1.8-2.1*lift,1,()=>{
          path('M-7 6Q-15 -2 -11 -6Q-9 -8 -6 -5Q-5 -15 2 -12Q10 -10 8 2L5 8Z',paper,3.6)
        });
        g.restore()
      }
      group(0,0,-.2+.22*lift,1,()=>{
        g.translate(-67,-59);
        path('M34 19L45 25L54 18L64 25L74 18L83 25L93 18L102 25L100 99L90 94L81 101L71 94L61 101L51 94L42 101L33 94Z',paper,3.4);
        if(t>.41&&t<.86)path('M52 44l9 5-9 3M84 44l-9 5 9 3',null,3.5);
        else{oval(57,47,3.3,6,ink);oval(78,47,3.3,6,ink)}
        path('M57 60Q68 76 79 60M48 80h39',null,3.4);path('M46 56l5 -1M84 55l5 -1',null,5,'#ff805a')
      })
    });
    sparkle(93,326,11+3*sin(t*9));sparkle(296,453,8+2*cos(t*9));
    if(t>.27)marks(277,303,.18,pop(t,.27,.5)*(1-leap))
  }
  function bang(t){
    const cy=canvas.wide?294:296;
    const a=out(t,.85,1.2);
    opacity(a*(1-smooth(t,1.08,1.63)),()=>group(201,cy,.1*t,a,()=>{
      for(let i=0;i<39;i++){
        g.rotate(tau/39);let r=i%2?170:130;
        path('M0 -'+r+' l-6 -200 13 -55Z',i%3?paper:orange)
      }
    }));
    const shock=out(t,.88,1.32);
    opacity(1-shock,()=>{g.beginPath();g.arc(201,cy,310*shock,0,tau);g.strokeStyle=paper;g.lineWidth=22*(1-shock);g.stroke()});
  }
  let font;
  function hero(t,l){
    const a=pop(t,.96,1.41);if(a<=0)return;
    group(205,111+27*(1-a),-.055,a,()=>{
      const n=l===1?24:35;
      for(const [x,y,c,w] of [[2,4,ink,9],[0,0,ink,8],[0,0,paper,l===0?1.4:0]])
        text(lines[l][0],x,y,n,l===2?700:900,c,.12,w);
      const wing=l===1?159:122;
      marks(wing,-2,.55,.67);group(-wing-9,2,0,1,()=>{g.scale(-1,1);marks(0,0,.52,.66)})
    })
  }
  function award(t,l,still){
    if(t<.91)return;
    const dt=t-.91,k=Math.max(dt-.24,0);
    const bounce=exp(-6.7*k)*cos(k*15);
    const z=dt<.24?.27+.92*out(t,.91,1.15):1+.19*bounce;
    const rise=1-out(t,.91,1.14),twist=-.28*rise+.063*exp(-5*k)*sin(k*16);
    const follow=Math.max(0,t-3.42);
    const bump=.023*sin(21*follow)*exp(-5*follow);
    const pose=story.arrival?.(dt)??[294+rise*52-5*bounce+1.7*sin(t*2.8),twist,z+bump];
    const y=canvas.wide?294+(pose[0]-294)*smooth(t,slideEnd,slideEnd+.22):pose[0];
    group(201,y,pose[1],pose[2],()=>{
      const r=133.21875;
      oval(0,6,r+1,r,ink);
      g.drawImage(medalAt?.(t,still)??medal,-147,-147,294,294);
      const flash=story.rimShine?dt-.79:((dt+1.6)%3.66)-2.33;
      if(style?.shine!==false&&flash>0&&flash<.68){
        g.save();g.beginPath();g.arc(0,0,r-5,0,tau);
        if(story.rimShine)g.arc(0,0,104,0,tau,true);
        g.clip();
        g.rotate(.38);g.translate(-195+390*flash/.68,0);
        g.fillStyle=style?style.light+'cf':'rgba(255,255,239,.43)';g.fillRect(-24,-180,30,360);
        g.fillStyle='rgba(255,255,255,.54)';g.fillRect(15,-180,7,360);
        g.restore()
      }
      story.detail?.(fx,t);
      for(const [x,y,start] of shinePoints){
        const u=t-start;
        const pulse=u>0?sin(PI*clamp((story.rimShine?u:u%3.66)/.52)):0;
        sparkle(x,y,(style?.shine===false?10:18)*pulse,paper,null,pulse*.21);
        sparkle(x+13,y-12,7*pulse,paper,null)
      }
    });
    const label=pop(t,1.3,1.66);
    if(label>0)group(201,426,-.05,label,()=>{
      const w=l===0?51:72;
      for(let side of [-1,1]){
        g.save();g.scale(side,1);
        path('M'+(w-13)+' -7h31l-8 13 8 13h-31Z',story.ribbon||'#ff8936',2.6);
        g.restore()
      }
      box(-w,-16,2*w,33,8,ink,2.7,ink);
      text(lines[l][1],0,.7,17,800,story.accent||yellow,0,.3);
      for(let side of [-1,1])sparkle((w-14)*side,0,4.2,story.accent||yellow,null)
    });
  }
  function legendInscription({t,l,v,name}){
    if(name>0)opacity(name,()=>group(0,-53+(1-name)*14,0,.9+name*.1,()=>{
      text(v[2],0,0,l===1?29:32,l===2?700:900,ink,0,l===0?.82:0);
      text(v[3],0,40,15,550,'#636054')
    }));
    const q=smooth(t,2.04,2.35),answer=out(t,3.15,3.39);
    const size=l===2?14.5:18;
    opacity(q,()=>text(v[4],0,73+9*(1-q),size,l===2?500:580,ink,.115,.12));
    if(answer>0){
      const emphasis=out(t,3.39,3.63);
      const [x,w]=[[37,36],[-91,98],[-86,72]][l];
      group(x,118,0,1,()=>{
        g.scale(emphasis,1);
        path('M-2 -6 Q'+w*.45+' -11 '+(w+5)+' -9 L'+w+' 2 Q'+w*.6+' 0 0 5Z',yellow)
      });
      opacity(answer,()=>text(v[5],0,110+12*(1-answer),size,700,ink,.115,.17));
      if(l===0&&t>3.5)marks(113,103,.15,.53*pop(t,3.5,3.74));
    }
  }
  function ticket(t,l){
    const a=pop(t,1.09,1.75);if(a<=0)return;
    const v=lines[l];
    group(201,548+542*(1-out(t,1.09,1.62))-62*(a-1),-.026+.145*(1-a),1,()=>{
      const shape='M-157 -169 H157 Q181 -169 181 -145 V17 A12 12 0 0 0 181 41 V139 Q181 163 157 163 H-157 Q-181 163 -181 139 V41 A12 12 0 0 0 -181 17 V-145 Q-181 -169 -157 -169Z';
      group(2.2,5,0,1,()=>path(shape,ink,2.5));
      path(shape,paper,2.6);
      g.save();g.setLineDash([4,5]);path('M-167 29H167',null,1.65,'#585544');g.restore();
      const name=pop(t,1.42,1.79);
      const write=story.inscription||legendInscription;
      write({t,l,v,name,opacity,group,text,measure,path,ink,yellow,smooth,out,sparkle,emphasis:story.emphasis?.[l]});
    });
    if(canvas.nativeControls)return;
    const btn=out(t,1.56,1.94);
    group(201,783+129*(1-btn),-.029,1,()=>{
      box(-181,-34+7,362,68,20,ink,2);
      box(-181,-34+4,362,68,20,paper,2);
      box(-181,-34,362,68,20,'#242422',2);
      text(v[6],5,0,22,720,paper,0,.22)
    })
  }
  function effects(t){
    const a=pop(t,.99,1.46);if(a<.01)return;
    for(const [x,y,r,c] of [[48,204,16,paper],[77,163,7,ink],[350,369,14,paper],[370,336,6,ink],[41,349,7,ink],[354,195,8,paper],[322,155,6,ink]]){
      const n=sin(x*4+t*3.2);
      sparkle(x,y+n*2,r*a*(1+.12*n),c,c===ink?null:ink,.14*n)
    }
    for(let sign of [-1,1]){
      group(201+sign*146,270,.06*sign,a,()=>{
        g.scale(sign,1);marks(-3,0,.94,.89,ink)
      })
    }
  }
  function render(clock,l=0,still=false){
    const t=clock-(story.delay||0);
    font=(l===2?'"Hiragino Sans",':l===1?'"Nunito","Helvetica Neue",Arial,system-ui,sans-serif,':'')+'"PingFang SC",-apple-system,sans-serif';
    const wide=canvas.wide;
    const padX=canvas.bleedX||0,padY=canvas.bleedY||0;
    const width=(wide?804:402)+2*padX,height=(wide?480:874)+2*padY;
    g.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    g.translate(padX,padY);
    g.lineCap=g.lineJoin='round';g.imageSmoothingQuality='high';
    g.save();
    const kick=t<.96||intro?0:exp(-11*(t-.96))*sin(77*(t-.96));
    g.translate(2.5*kick,5*kick);
    const lift=wide?19:0;
    g.translate(0,-lift);
    const settled=wide&&!canvas.held?smooth(t,.96,slideEnd):1;
    const dx=201*(1-settled),dy=(240+lift-294)*(1-settled);
    g.translate(dx,dy);
    backdrop(t,-padX-dx,lift-padY-dy,width,height);
    if(t<.91){
      g.save();
      if(wide&&!story.opensFrom)g.translate(0,294-385);
      story.mount?.(fx,artwork,t);
      if(intro)intro(clock,l);
      else opacity(1-smooth(t,.85,.91),()=>charge(t));
      g.restore()
    }
    if(style)burst(fx,style,t-.91);
    else if(t>(intro ? .91 : .85))bang(t);
    confetti(t,false);
    if(wide)group(603-dx,232-dy,0,.94,()=>{
      g.translate(-201,-548);ticket(t,l)
    })
    else ticket(t,l);
    hero(t,l);award(t,l,still);effects(t);
    confetti(t,true);
    const bloomStrength=story.bloom??(intro?1:.85);
    opacity(bloomStrength*smooth(t,intro ? .87 : .84,.91)*(1-smooth(t,.91,intro?1.15:1.055)),()=>{
      const y=wide?294:intro?385:299;
      const bloom=g.createRadialGradient(201,y,intro?156:50,201,y,465);
      bloom.addColorStop(0,'#fffdf1');bloom.addColorStop(1,'#fffbe100');
      g.fillStyle=bloom;g.fillRect(201-465,y-465,930,930)
    });
    g.restore()
  }
  return {render,medal,subject,rim,backing};
}

const seasons={
  tier:'epic',assets:['sessi-12.png','seasons.svg'],
  build:([subject,background])=>({subject,backing:painted(background)}),
  delay:.97, ribbon:'#ae76f4', accent:'#e4beff', rimShine:true,
  sound:{file:'shutter.wav',at:1.81},
  intro:photoBooth,
  arrival:photoArrival,
  inscription:photoInscription,
  lines:[
    ['获得新成就！','史诗','春夏秋冬','与同一位学生的授课跨度满 1 年','去年这会儿，咱俩还在做自我介绍呢。','','好极了！'],
    ['Achievement unlocked!','Epic','Four Seasons Together','Taught the same student at least 1 year\nafter their first lesson','This time last year, we were still','introducing ourselves.','Awesome!'],
    ['実績を解除！','エピック','春夏秋冬','同じ生徒の初回レッスンから\n直近のレッスンまでが1年以上','去年の今ごろは、まだお互いに','自己紹介してたんだよね。','やった！']
  ]
};

function photoArrival(dt){
  const v=Math.min(1,dt/.58),a=(1-v)**3*(1-4.8*v);
  return [294+91*a,-.069*Math.sin(2*Math.PI*v)*(1-v),1+.504*a]
}
function photoInscription({t,l,v,name,opacity,group,text,measure,path,ink,yellow,smooth,out,sparkle}){
  const reasons=v[3].split('\n');
  if(name>0)opacity(name,()=>group(0,-53+(1-name)*14,0,.9+name*.1,()=>{
    text(v[2],0,l===0?0:-7,l===1?26:32,l===2?700:900,ink,0,l===0?.82:0);
    reasons.forEach((s,i)=>text(s,0,(l===0?40:30)+21*i,15,550,'#636054'));
  }));
  const a=smooth(t,1.91,2.21),b=smooth(t,2.22,2.54),s=out(t,2.54,2.94);
  const size=l===0?18:17;
  const x=-measure(v[4],size,600)/2;
  const width=measure(['去年这会儿','This time last year','去年の今ごろ'][l],size,600)*s;
  if(s>0)group(x,l===0?100:84,0,1,()=>{
    path('M-3 -3 Q'+width*.45+' -10 '+width+' -6 L'+(width-3)+' 3 Q'+width*.6+' 1 0 6Z',yellow);
    sparkle(width+5,-3,6*Math.sin(s*Math.PI),'#ff8845',null)
  });
  opacity(a,()=>text(v[4],0,(l===0?92:76)+7*(1-a),size,600,ink,.115,.12));
  if(v[5])opacity(b,()=>text(v[5],0,107+7*(1-b),17,600,ink,.115,.12))
}

function photoBooth(draw,[,seasonsArt]){
  const {g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,pop,out}=draw;
  const {PI,sin,exp}=Math,edge='#30251e',cream='#fff6ed',blush='#ff7550',blue='#3058d6';
  function stroke(d,w=10,c=edge){path(d,null,w,c)}
  function clipCircle(r,start=0,end=2*PI){
    g.beginPath();g.moveTo(0,0);g.arc(0,0,r,start,end);g.closePath();g.clip()
  }
  function circle(x,y,r,c){oval(x,y,r,r,c)}
  function hat(t){
    const u=Math.max(0,t-1.12);
    const hop=sin(17*u)*exp(-6*u);
    group(441,395-58*hop+15*(1-smooth(t,.84,1.2)),-.24*(1-smooth(t,.84,1.39))+.22*hop,1,()=>{
      g.translate(-441,-395);
      path('M466 351L491 320Q499 311 508 322Q514 327 505 336L482 363Z',blue,9,edge);
      path('M373 388C325 342 394 296 475 338C545 368 555 412 518 430L497 436Z',blue,10,edge);
      path('M448 393Q534 427 527 377Q554 411 516 427Z','#2244a4');
      path('M386 348Q393 333 418 335Q432 340 414 345L395 352Q384 354 386 348','#6a90fa');
      path('M370 387C376 351 520 409 508 434Q499 447 483 436Q428 402 382 397Q371 396 370 387Z',blue,8,edge)
    })
  }
  function teacher(t,squeeze){
    const enter=out(t,0,.61),look=smooth(t,.35,.59)*(1-smooth(t,.97,1.15));
    const jolt=Math.max(0,t-1.12),bump=sin(15*jolt)*exp(-7*jolt);
    const turn=.111*(1-squeeze)+.092*bump;
    const x=387-37*(1-squeeze)-96*(1-enter)-17*bump;
    const y=540+138*(1-enter)-12*sin(PI*enter)+10*bump;
    group(x,y,turn,.93+.07*enter,()=>{
      g.translate(-387,-540);
      stroke('M283 560C234 585 239 651 288 642',20);
      const cheek=510-19*squeeze;
      path('M282 692Q303 653 258 385L300 403 329 363 365 391 391 370 423 402 457 381 511 422Q'+cheek+' 512 514 558L506 689 471 663 447 692 416 665 388 692 361 669 337 693 314 676Z',cream,13,edge);
      path('M266 398Q325 551 307 672L290 681Q307 631 266 398','#ffe5c5');
      path('M389 398Q462 419 490 458L500 437Z','#fbd1b8');
      hat(t);
      group(292,635-44*look,.14*look,1,()=>{
        path('M-26 9C-38 -28 3 -43 24 -22Q37 -2 24 9Q10 44 -20 24Z',cream,10,edge)
      });
      group(14*look,5*look,0,1,()=>{
        const blink=smooth(t,.32,.37)*(1-smooth(t,.37,.44));
        group(363,477,-.11,1,()=>oval(0,0,16,28-24*blink,edge));
        if(t<1.2)oval(443,469,15,26-22*blink,edge);
        else stroke('M457 458Q434 474 422 489Q448 481 462 489',11);
        stroke('M317 520L346 513M442 510L460 507',19,blush);
        if(t<1.12)stroke('M369 537Q395 568 426 529',11);
        else stroke('M369 533Q383 566 404 537Q423 560 433 531',11)
      });
      stroke('M340 607L468 589',11);
      opacity(smooth(t,1.14,1.27),()=>stroke('M463 531Q471 516 488 515M463 546Q473 532 484 531',3,'#ae764e'))
    })
  }
  function peaceSign(t){
    const up=pop(t,1,1.45),open=smooth(t,1.12,1.29);
    const x=683+31*up+14*sin(PI*up),y=612-60*up;
    stroke('M668 630Q' + (690+34*up)+' 632 '+x+' '+y,18);
    group(x,y,-.3*(1-up),.76+.24*up,()=>{
      const height=-25-31*open;
      const hand='M-20 -21Q-43 '+height+' -24 '+(height-12)+'Q-9 '+(height-20)+' 2 -35Q22 '+(height-20)+' 35 '+(height-10)+'Q48 '+height+' 24 -21C53 3 16 39 -14 29C-39 22 -52 -14 -20 -21Z';
      path(hand,cream,9,edge);
      stroke('M-7 -15C12 -13 8 16 -12 9',5)
    })
  }
  function student(t,squeeze){
    const enter=out(t,.17,.79),look=smooth(t,.42,.65)*(1-smooth(t,.95,1.05));
    const up=sin(PI*smooth(t,.79,1.23));
    group(620+44*(1-squeeze)+125*(1-enter),540+121*(1-enter)-38*up,-.12*(1-squeeze)+.12*up,.9+.1*enter,()=>{
      g.translate(-620,-540);
      path('M712 552Q790 565 780 660Q777 698 719 689Z','#ff6d32',10,edge);
      stroke('M724 602Q764 580 776 616M728 652Q753 659 779 648',7);
      path('M497 690Q501 614 490 589Q474 554 494 515Q478 484 509 430L534 441 564 403 595 426 628 389 665 418 706 385Q724 486 724 561Q744 665 723 692L692 671 662 693 634 672 607 693 577 671 550 693 525 673Z',cream,12,edge);
      path('M705 399Q677 544 718 684Q730 673 722 609Z','#ffe6c5');
      path('M674 682Q612 601 690 564L703 579Q653 611 691 669Z','#ff6932',9,edge);
      group(-7*look,0,0,1,()=>{
        if(t<1.05){
          oval(539,491,14,24,edge);oval(621,480,14,24,edge);
          stroke('M557 541Q578 567 608 530',10);
        }else{
          stroke('M517 508Q535 454 561 501M601 494Q620 443 648 490',11);
          path('M544 535Q612 509 622 518C633 559 593 645 544 535Z','#ff7969',8,edge);
          path('M549 552Q569 527 598 521L544 535Z',edge)
        }
        stroke('M504 531L525 525M642 510L666 504',19,blush)
      });
      stroke('M522 615H632',11);
      peaceSign(t)
    })
  }
  function landscape(t){
    const progress=smooth(t,-.23,1.29);
    g.drawImage(seasonsArt,-512,-512);
    if(progress<1){
      g.save();
      clipCircle(358,PI+2*PI*progress,3*PI);
      g.fillStyle='#ffffebbc';g.fillRect(-360,-360,720,720);g.restore()
    }
    for(const [x,y,when] of [[-164,-240,.2],[165,-221,.5],[115,265,.81],[-117,266,1.05]]){
      const life=smooth(t,when,when+.53);
      opacity(sin(PI*life),()=>{
        g.strokeStyle='#fffef1';g.lineWidth=11*(1-life);
        g.beginPath();g.arc(x,y,37+life*83,0,PI*2);g.stroke()
      });
      sparkle(x+60,y-31,30*sin(PI*life),paper,null,life*.4)
    }
  }
  function particles(t){
    for(let i=0;i<15;i++){
      const f=(.03*i+t*(.33+.046*(i%4)))%1;
      const side=i%2?1:-1;
      const x=side*(213+77*sin(i*4.71+f*2.6)+77*f);
      if(Math.abs(x)<252)continue;
      const y=-350+696*f;
      opacity(sin(PI*f)*smooth(Math.abs(x),252,291),()=>group(x,y,i+6*f,.54+(i%3)*.29,()=>{
        if(x<0&&y<0)path('M0 28Q-32 -5 -12 -21L0 -15L6 -24Q28 -6 0 28Z','#ff7399');
        else if(x>0&&y>0)path('M-20 -15Q15 -24 22 22Q-11 21 -20 -15Z','#ee671f');
        else if(y<0)sparkle(0,0,14,paper,null);
        else circle(0,0,10,paper)
      }))
    }
  }
  function viewfinder(t){
    const lock=smooth(t,1.38,1.61);
    for(const i of [-1,1])for(const j of [-1,1]){
      group(201+i*(163-18*lock),385+j*(163-18*lock),0,1,()=>{
        g.scale(-i,-j);
        stroke('M0 36V10Q0 0 10 0H36',10,ink);
        stroke('M0 36V10Q0 0 10 0H36',4.5,lock>.9?'#8effd0':paper)
      })
    }
    group(201,165,-.095+.04*sin(t*5),.94+.08*lock,()=>{
      path('M-28 18Q-33 18 -33 12V-11Q-33 -17 -25 -17H-17L-12 -25H8L14 -17H26Q32 -17 32 -11V12Q32 18 26 18Z',paper,3.7,ink);
      circle(0,1,14,ink);circle(0,1,10,'#ae7aef');circle(0,1,6,ink);
      circle(-4,-3,3,paper);circle(22,-8,3,'#ff633d');
      if(t>1.4)marks(39,-18,.32,.73*pop(t,1.4,1.67))
    });
    for(let i=0;i<3;i++){
      const on=out(t,.1+.54*i,.32+.54*i);
      const r=5+2*on;
      circle(176+25*i,591,r+2,ink);
      circle(176+25*i,591,r,on===1?ink:paper)
    }
    for(const [x,y,r] of [[86,184,9],[329,591,13],[81,585,6],[277,132,5]]){
      sparkle(x,y,r+1.8*sin(5*t+x),paper,ink,.19*sin(5*t))
    }
  }
  return t=>{
    const squeeze=smooth(t,.8,1.23);
    const r=150+5*out(t,0,.73)+3*sin(PI*squeeze);
    group(201,385,0,r/352,()=>{
      circle(0,11,365,ink);
      circle(0,0,365,ink);circle(0,0,356,paper);
      clipCircle(352);
      landscape(t);
      g.save();g.translate(-512,-512);
      teacher(t,squeeze);student(t,squeeze);
      const bump=sin(PI*smooth(t,1.07,1.54));
      if(bump>0)marks(525,342,.58,1.26*bump,'#ff703d');
      g.restore();
      particles(t);
    });
    viewfinder(t)
  }
}

const grade={
  basic:{names:['普通','Common','ノーマル'],ribbon:'#e9dcbe',accent:'#fff3dc',light:'#fff6da',stars:6,confetti:0,shine:false},
  rare:{names:['稀有','Rare','レア'],ribbon:'#53c6ff',accent:'#9ceaff',light:'#bbfaff',stars:11,confetti:0,shine:true},
  epic:{names:['史诗','Epic','エピック'],ribbon:'#ae76f4',accent:'#e4beff',light:'#e6c4ff',stars:15,confetti:56,shine:true},
  legend:{names:['传说','Legendary','レジェンド'],ribbon:'#ff8936',accent:'#ffda4c',light:'#ffe278',stars:18,confetti:78,shine:true}
};
function entrance(tier) {
  const style=grade[tier];
  return {
    tier,style,ribbon:style.ribbon,accent:style.accent,rimShine:true,
    delay:-.25,
    intro:({g,group,oval,path,opacity,sparkle,ink,paper,smooth,out})=>clock=>{
      const turn=smooth(clock,.04,.56), expand=out(clock,.04,.41);
      const cinch=smooth(clock,.44,.61);
      const y=g.canvas.wide?385:394-49*turn;
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4+turn*.58,r=138-81*turn;
        const sz=[5,9,6,13][i%4];
        sparkle(201+r*Math.cos(a),y+r*Math.sin(a),sz*(1-cinch)*(.4+.6*expand),i%2?paper:style.light,ink,a)
      }
      group(201,y,-.37+.4*turn,(.51+.49*expand)*(1-.33*cinch),()=>{
        oval(0,4,70,70,ink);oval(0,0,70,70,ink);oval(0,0,66,66,style.ribbon);
        oval(0,0,56,56,ink);oval(0,0,52,52,paper);
        group(0,0,Math.PI*.52*turn,1,()=>{
          path('M0 -46 Q7 -6 41 0 Q6 5 0 46 Q-6 5 -41 0 Q-6 -6 0 -46Z',style.accent,3.5);
          sparkle(0,0,19,paper,null)
        });
        opacity(1-cinch,()=>{
          for(const sign of [-1,1]){
            group(0,0,sign===1?Math.PI:0,1,()=>{
              g.beginPath();g.arc(0,0,81,-.3+turn*2.4,.9+turn*2.4);
              g.strokeStyle=ink;g.lineWidth=3;g.stroke();
              g.beginPath();g.arc(0,0,91,-.56+turn*2.4,.18+turn*2.4);
              g.strokeStyle=paper;g.lineWidth=5;g.stroke()
            })
          }
        })
      })
    },
    arrival:dt=>{
      const p=Math.min(1,dt/.58),r=(1-p)**3*(1-6.8*p);
      return [294+(r>0?51:-25)*r,.19*r,1-(r>0 ? .65 : .26)*r]
    }
  }
}
function burst({g,group,opacity,sparkle,smooth,out,ink,paper},style,dt){
  if(dt<=0||dt>1.41)return;
  const p=out(dt,0,.56),fade=1-smooth(dt,.28,.69);
  group(201,294,0,1,()=>{
    if(fade>0){
      opacity(.8*fade,()=>{
        g.beginPath();g.arc(0,0,71+p*159,0,2*Math.PI);
        g.strokeStyle=style.light;g.lineWidth=16*fade;g.stroke()
      })
    }
    for(let i=0;i<style.stars;i++){
      const u=dt-(i%4)*.042;
      if(u<=0)continue;
      const a=i*Math.PI*2/style.stars-.33+.18*u, r=69+(76+(i*43%47))*out(u,0,.61);
      const z=smooth(u,0,.13)*(1-smooth(u,.28,.87));
      if(z<=0)continue;
      const x=r*Math.cos(a),y=r*Math.sin(a)+37*u*u;
      sparkle(x,y,(i%3===0?14:8)*z,i%2?paper:style.light,i%3===0?ink:null,a*.35)
    }
  })
}
function trophyFlash({g,group,opacity,sparkle,paper,ink,smooth,path},t) {
  const focus=smooth(t,2.27,2.47)*(1-smooth(t,2.73,2.87));
  if(focus>0)opacity(focus,()=>group(-18,-63,0,1+.23*(1-focus),()=>{
    for(const x of [-1,1])for(const y of [-1,1]){
      g.save();g.scale(x,y);
      path('M27 -26H37V-16',null,4,ink);
      path('M27 -26H37V-16',null,2.1,paper);
      g.restore()
    }
  }));
  const u=(t-2.55)/.59;
  if(u<=0||u>=1)return;
  const boom=Math.sin(Math.PI*Math.sqrt(u));
  group(-18,-64,0,1,()=>{
    opacity(.65*boom,()=>{
      const glow=g.createRadialGradient(0,0,0,0,0,41);
      glow.addColorStop(0,paper);glow.addColorStop(1,'#fff5ab00');
      g.fillStyle=glow;g.fillRect(-42,-42,84,84)
    });
    sparkle(-10,-10,22*boom,paper,null,.12+.42*u);
    sparkle(15,5,9*boom,'#ffffc8',null)
  })
}
function ticketHeading({l,v,name,opacity,group,text,measure,ink}) {
  const reason=v[3].split('\n'),title=v[2].split('\n');
  const fit=(s,n,w)=>Math.min(n,319*n/measure(s,n,w));
  if(name>0)opacity(name,()=>group(0,-53+(1-name)*14,0,.9+name*.1,()=>{
    const bold=l===2?700:900;
    const two=title.length>1;
    const size=Math.min(...title.map(s=>fit(s,two?24:l===1?28:32,bold)));
    title.forEach((s,i)=>text(s,0,two?-26+26*i:reason.length===1?0:-6,size,bold,ink,0,l===0?.82:0));
    reason.forEach((s,i)=>text(s,0,(reason.length===1?40:30)+21*i,fit(s,15,550),550,'#636054'));
  }));
}
function inscription(draw,pauseBeforeReply=0) {
  const {t,l,v,opacity,group,text,measure,path,ink,yellow,smooth,out,sparkle,emphasis}=draw;
  ticketHeading(draw);
  const lines=v.slice(4,6).filter(Boolean).flatMap(s=>s.split('\n'));
  const n=l===0?18:17;
  const size=Math.min(n,...lines.map(s=>319*n/measure(s,n,600)));
  lines.forEach((s,i)=>{
    const wait=v[5]&&i===lines.length-1?pauseBeforeReply:0;
    const a=smooth(t,1.96+.36*i+wait,2.22+.36*i+wait);
    const y=lines.length===1?94:lines.length===2?76+35*i:62+31*i;
    if(emphasis&&s.includes(emphasis)){
      const u=out(t,2.29+.35*i+wait,2.64+.35*i+wait);
      const width=measure(emphasis,size,600)+5;
      const x=measure(s.slice(0,s.indexOf(emphasis)),size,600)-measure(s,size,600)/2-2.5;
      if(u>0)group(x,y+8,0,1,()=>{
        const w=u*width;
        path('M-3 -3 Q'+w*.45+' -9 '+w+' -6 L'+(w-3)+' 3 Q'+w*.6+' 1 0 6Z',yellow);
        sparkle(w+6,-4,6*Math.sin(u*Math.PI),'#ff8845',null)
      })
    }
    opacity(a,()=>text(s,0,y+7*(1-a),size,600,ink,.115,.12))
  })
}

function greeting({g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,out,pop},[,room]) {
  const coral='#ff754e',tau=2*Math.PI;
  const ease=(v,a,b)=>a+(b-a)*v;
  function shoe(x,y,rad) {
    group(x,y,rad,1,()=>{
      path('M-22 7C-20 -15 19 -20 23 7Q5 11 -22 7Z',coral,5.4);
      path('M-14 -2Q-5 -11 7 -8',null,3,'#ffa677');
      path('M-22 7Q-1 10 23 7',null,6)
    })
  }
  function hand(x,y,angle) {
    group(x,y,angle,1,()=>{
      path('M-2 17Q-21 11 -18 -4C-17 -13 -10 -12 -6 -8Q-4 -25 8 -23C22 -20 24 8 6 17Z',paper,5.4)
    })
  }
  function face(t,look,joy,notice) {
    const blink=1-.96*Math.max(0,1-Math.abs(t-.9)/.062);
    group(look*9,2.2*Math.sin(t*6)-6*notice,0,1,()=>{
      for(const side of [-1,1]){
        const x=side*22;
        if(joy>.48)path('M'+(x-11)+' -22q11 -26 22 0',null,6.4);
        else {
          oval(x,-25,6+notice*1.8,(10+4*notice)*blink,ink);
          if(notice>.1)oval(x+1.8,-31,notice*3.1,notice*3.5,paper);
          group(x,-45+4*Math.abs(look),side*.29,1,()=>path('M-6 0Q0 2 7 0',null,3.7))
        }
        group(side*36,-8,0,1,()=>path('M-6 0h12',null,10,coral))
      }
      if(joy>.05){
        const h=38*joy;
        path('M-16 -6Q-22 -6 -19 1Q0 '+(h*1.4)+' 19 1Q22 -6 16 -6Z',coral,5.5)
      }else if(notice>.35){
        oval(0,0,7,9,ink);oval(0,2,3.4,4.2,coral)
      }else path('M-10 3Q0 0 11 4',null,5)
    })
  }
  function wave(t){
    const look=-smooth(t,.08,.27)+2*smooth(t,.51,.68)-smooth(t,.91,1.04);
    const notice=smooth(t,1.04,1.16)*(1-smooth(t,1.39,1.63));
    const joy=smooth(t,1.34,1.51),reach=smooth(t,1.31,1.61);
    const tap=Math.max(0,Math.sin(t*tau*1.77))*(1-smooth(t,.82,1.15));
    const hop=Math.max(0,Math.min(1,(t-1.4)/.47));
    const lift=4*hop*(1-hop);
    const settle=Math.max(0,t-1.87);
    const land=Math.exp(-8.2*settle)*Math.sin(23*settle);
    const bend=12*Math.sin(Math.PI*smooth(t,1.18,1.41))+8*land;
    const sway=.052*look-.18*joy+.041*Math.sin(t*14)*reach;
    const x=199-14*reach+look*5+2.7*Math.sin(t*4.2);
    const y=368+2.7*Math.sin(t*6.4)-32*lift+bend-5*reach;
    const skip=smooth(t,1.33,1.65);
    const footY=488-19*lift;
    const rightX=x+38+31*skip+6*tap;
    const rightY=footY-44*skip-10*tap-10*lift;
    oval(195-19*reach,497,65-15*reach-19*lift,7-3*lift,'#a449254d');
    path('M'+(x-22)+' '+(y+52)+'Q'+(x-30)+' '+(y+99)+' '+(x-34)+' '+footY,null,11);
    path('M'+(x+19)+' '+(y+46)+'Q'+(x+38)+' '+(y+92-10*skip)+' '+rightX+' '+rightY,null,11);
    shoe(x-34,footY,-.05-.33*reach+.16*land);
    shoe(rightX,rightY,.02-.82*reach+.19*tap);
    group(x,y,sway,1,()=>{
      const swing=Math.sin((t-1.5)*tau*2.68)*reach;
      const elbowX=111-13*reach,elbowY=26-49*reach;
      const hx=ease(reach,37,106)+swing*14,hy=ease(reach,51,-57)+swing*5;
      path('M-50 8Q-113 32 '+(-40-25*reach)+' '+(48-10*reach),null,11);
      path('M50 6Q'+elbowX+' '+elbowY+' '+hx+' '+hy,null,11);
      hand(hx,hy,.46+swing*.57);
      const leftX=-33-35*reach,leftY=43-8*reach;
      if(reach<.74)hand(leftX,leftY,-1.44*reach+.34);
      path('M-63 -68L-45 -59L-29 -75L-10 -62L8 -75L27 -62L44 -78L60 -66L58 64L45 56L29 69L11 56L-7 69L-25 56L-43 70L-59 58Z',paper,6.8);
      path('M-54 50L-55 -40',null,4,'#ffebce');
      path('M-34 36H32',null,6.6);
      face(t,look,joy,notice);
      if(reach>=.74)hand(leftX,leftY,-1.44*reach+.34)
    });
    const bubble=pop(t,.015,.21)*(1-smooth(t,.94,1.06));
    if(bubble>0)group(169,210,-.07,bubble,()=>{
      path('M-25 -22H22Q46 -22 46 0Q46 18 25 21L29 36L10 22H-24Q-46 22 -46 0Q-46 -22 -25 -22Z',paper,3.4);
      for(let i=0;i<3;i++){
        const start=.12+.265*i, a=pop(t,start,start+.14);
        if(a>0)oval(-20+20*i,-1-2*Math.sin(8*t+i),a*4.8,a*4.8,ink)
      }
    });
    const found=pop(t,1.05,1.23)*(1-smooth(t,1.39,1.55));
    if(found>0)marks(272,245,-.32,1.35*found,'#ff5f33');
    if(joy>0){
      sparkle(98,334,(11+2*Math.cos(14*t))*joy);
      sparkle(304,451,(8+2*Math.sin(9*t))*joy);
      for(let j=0;j<2;j++)group(316+14*j,272+8*j,.45,.86,()=>{
        opacity(reach*(.55+.4*Math.sin(t*15+j)),()=>path('M0 -20Q11 -9 15 6',null,4.8,'#ff6036'))
      })
    }
  }
  return t=>{
    const a=out(t,0,.26);
    group(201,g.canvas.wide?385:389,0,.94+.06*a,()=>{
      oval(0,4,146,146,ink);oval(0,0,146,146,paper);
      oval(0,0,141,141,ink);
      g.save();g.beginPath();g.arc(0,0,138,0,tau);g.clip();
      g.drawImage(room,-201,-201,402,402);
      g.restore();g.translate(-201,-389);
      wave(t)
    });
    sparkle(64,276,11+1.5*Math.sin(6*t));
    sparkle(332,487,14+2*Math.cos(6*t))
  }
}
function waveArrival(dt) {
  const p=Math.min(1,dt/.59), r=(1-p)**3*(1-4.5*p);
  return [294+95*r,-.071*Math.sin(p*Math.PI*2)*(1-p),1+.351*r]
}

function sample(tier,spec){
  const shared=[['获得新成就！','好极了！'],['Achievement unlocked!','Awesome!'],['実績を解除！','やった！']];
  const lines=spec.lines.map((line,i)=>[shared[i][0],grade[tier].names[i],...line,shared[i][1]]);
  return {...entrance(tier),...spec,lines}
}
const stories={
  '09':sample('basic',{
    assets:['sessi-09.png','classroom.svg'],
    emphasis:['上次课上得还行','went okay','悪くなかった'],
    build:studentWave,delay:1.47,intro:greeting,arrival:waveArrival,inscription,
    lines:[
      ['又见面啦！','在两个不同日期给同一位学生上过课','呼，看来上次课上得还行。',''],
      ['You’re Back!','Taught the same student on 2 different days','Whew. Guess the first lesson went okay.',''],
      ['また会えた！','同じ生徒を通算2日教える','ほっ。前のレッスン、悪くなかったみたい。','']
    ]
  }),
  '04':sample('rare',{
    assets:['sessi-04.png','stage.svg'],
    emphasis:['截个图','screenshot','スクショ'],
    build:([art,field])=>illustration([art,painted(field)],639,528,666,hundred),detail:trophyFlash,inscription,
    lines:[
      ['百课达人','累计授课 100 节','破百了！！！','等会儿，我截个图。'],
      ['The 100 Club','Taught 100 lessons','I HIT 100!!!','Hang on, let me get a screenshot.'],
      ['祝・100コマ','通算100コマ教える','100コマいった！！！','ちょっと待って、スクショ撮る。']
    ]
  }),
  '18':sample('epic',{
    assets:['sessi-18.png'],
    emphasis:['只讲五分钟','actually mean it','ちゃんと5分'],
    build:([art])=>illustration([art,clockwork()],623,668,631),inscription,
    lines:[
      ['时间管理大师','累计授课 1,000 小时','现在我说“再讲五分钟”，','就真的只讲五分钟'],
      ['Right on the Dot','Taught for a total of 1,000 hours','When I say “five more minutes,”','I actually mean it now.'],
      ['時間の魔術師','通算1,000時間教える','最近は「あと5分だけ」って言ったら、','ちゃんと5分で終われる。']
    ]
  }),
  '12':seasons,
  '08':legend
};
const demonstrationOrder=['09','04','18','12','08'];

const januaryPose=[606,627,712];
function january(g) {
  g.save();g.translate(703,883);g.transform(1,-.026,-.112,1,0,0);
  const one=new Path2D('M-95 -77L-38 -132H49V67H104V132H-96V67H-44V-32L-75 -10Z');
  g.fillStyle='#ffcc79';g.translate(0,9);g.fill(one);
  g.fillStyle='#ee4934';g.translate(0,-12);g.fill(one);
  g.lineWidth=10;g.strokeStyle='#a12b27';g.stroke(one);
  g.fillStyle='#ff9950';g.fill(new Path2D('M-66 -82L-29 -115H32V-99H-26Z'));
  const glint=new Path2D('M0 -53Q6 -6 41 0Q5 6 0 53Q-8 6 -41 0Q-5 -6 0 -53Z');
  for(const x of [-1,1]){
    g.save();g.translate(168*x,-32*x);g.fillStyle='#ffbe2f';g.fill(glint);g.restore()
  }
  g.restore();
}
function lastPage(g){
  g.save();g.translate(279,934);g.transform(1,.071,0,1,0,0);
  const digits=new Path2D('M-171 -55Q-89 -79 -91 -30Q-93 -4 -138 -2Q-82 -4 -89 34Q-98 74 -177 53 M40 -54C-43 -88 -67 72 -2 60C59 59 62 -26 -36 0 M179 -58H100L94 -5C200 -38 211 80 95 56');
  g.lineWidth=37;g.strokeStyle='#fdc164';g.stroke(digits);
  g.translate(0,-8);g.strokeStyle='#b73a24';g.stroke(digits);
  g.restore();
  g.save();g.translate(494,452);g.transform(.72,.46,-.63,.77,0,0);
  for(let row=0;row<4;row++)for(let col=0;col<7;col++){
    if((row===0&&col===0)||(row===3&&col>4))continue;
    const p=new Path2D(),x=col-3;
    p.roundRect(41*x-12,42*row-75-1.5*x*x,27,24,6);
    g.fillStyle=col>=5?'#fa8560':'#ce9e60';g.fill(p)
  }
  g.restore()
}
function photoBackdrop() {
  return badgeLayer(g=>{
    const field=g.createLinearGradient(300,179,684,878);
    field.addColorStop(0,'#a93871');field.addColorStop(.45,'#ff6f65');field.addColorStop(1,'#ffbb4a');
    g.fillStyle=field;g.fillRect(0,0,1024,1024);
    g.save();g.translate(512,512);g.rotate(.38);
    for(const [i,c] of ['#68389b','#43cee3','#dfea6e','#ffd142','#fff8ce'].entries()){
      g.fillStyle=c;g.fillRect(-443,i*37-137,886,38)
    }
    g.restore();
    const spark=new Path2D('M0 -29 Q3 -4 22 0 Q3 4 0 29 Q-3 4 -22 0 Q-3 -4 0 -29');
    for(const [x,y,s]of [[292,287,.68],[391,231,1.2],[621,200,.65],[769,290,1.05],[808,362,.5],[236,630,.8],[288,679,.45],[758,679,1.35],[447,825,.67]]){
      g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fffaed';g.fill(spark);g.restore()
    }
  },true)
}
function instantPrint(g,art,developed=1,mark=1) {
  const ink='#292320';
  const stock=new Path2D();stock.roundRect(-213,-241,426,482,23);
  g.fillStyle='#fffcf0';g.fill(stock);
  g.strokeStyle=ink;g.lineWidth=16;g.stroke(stock);
  const shot=new Path2D();shot.roundRect(-186,-211,372,349,9);
  g.fillStyle='#2f2742';g.fill(shot);
  if(developed>0){
    g.save();g.clip(shot);
    const sky=g.createLinearGradient(-15,-212,15,102);
    sky.addColorStop(0,'#67cfff');sky.addColorStop(.85,'#adf7ed');
    g.globalAlpha*=developed;g.fillStyle=sky;g.fill(shot);
    g.fillStyle='#ecfff5';
    g.fill(new Path2D('M-208 18Q-158 -18 -136 30Q-100 24 -80 84L-125 188H-213ZM63 98Q111 14 159 34Q162 3 220 12V174H70Z'));
    g.drawImage(art,-219,-218,439,439);
    g.restore()
  }
  g.strokeStyle=ink;g.lineWidth=9;g.stroke(shot);
  if(mark<=0)return;
  g.save();g.translate(0,188);g.scale(mark,mark);
  const stroke=new Path2D('M-97 -4L-69 -29L-79 25 M-29 25C-73 20 -28 -54 -11 -27C1 -10 -7 23 -29 25Z M33 24C-5 26 19 -45 48 -31C68 -24 53 23 33 24Z');
  g.strokeStyle='#eb4234';g.lineWidth=15;g.stroke(stroke);
  g.strokeStyle='#f89322';g.lineWidth=10;
  g.stroke(new Path2D('M-122 8L-148 9 M-123 -11L-146 -26 M118 8L146 5M119 -11L141 -29'));
  g.restore()
}
function hundredDays([art]){
  const subject=badgeLayer(g=>{
    g.translate(512,512);g.rotate(-.153);instantPrint(g,art)
  });
  return {subject,backing:photoBackdrop()}
}

const mountScale=1.365;
function paperMount({g,group,ink,smooth},{backing,rim},t){
  const p=smooth(t,.58,.91);
  if(p<=0)return;
  group(201,385,-.15*(1-p),mountScale*p,()=>{
    g.fillStyle=ink;g.beginPath();g.arc(0,6,133.21875,0,Math.PI*2);g.fill();
    g.drawImage(backing,-147,-147,294,294);
    g.drawImage(rim,-147,-147,294,294)
  })
}
function paperArrival(dt){
  const p=Math.min(1,dt/.61),settle=(1-p)**3*(1-4.6*p);
  return [294+91*settle,-.06*Math.sin(2*Math.PI*p)*(1-p),1+(mountScale-1)*settle]
}

function turnTheYear({g,group,smooth,out,sparkle,paper},t){
  const p=smooth(t,1.52,2.25);
  const [size,x,y]=januaryPose;
  const scale=size*294/(1254*1024);
  group((703-x)*scale,(883-y)*scale,0,scale,()=>{
    if(p<1){
      g.save();
      g.transform(1,-.026,-.112,1,0,0);
      const flap=p*Math.PI;
      const turn=Math.cos(flap),curl=46*Math.sin(flap);
      const up=smooth(p,.52,.94);
      const top=-143-curl*.38,base=top+300*turn*(1-up);
      const sheet=new Path2D();
      sheet.moveTo(-235,top);sheet.lineTo(235,top-1);
      sheet.quadraticCurveTo(232+curl*.6,(top+base)/2,235+curl,base-curl);
      sheet.quadraticCurveTo(22,base+curl,-235+curl,base);sheet.closePath();
      g.save();g.clip(sheet);g.fillStyle=turn>=0?'#fffef9':'#ffd693';g.fillRect(-300,-540,620,780);
      if(turn>0){
        g.translate(curl*.56,top+148*turn);g.scale(1,turn);
        const digits=new Path2D('M-190 -58L-130 -115H-95V114M-190 114H-50M25 -62C36 -151 207 -131 162 -28C146 8 76 48 20 115H183');
        g.lineWidth=56;g.strokeStyle='#214473';g.stroke(digits)
      }
      g.restore();
      if(curl>0){
        g.lineWidth=4;g.strokeStyle='#954920';g.stroke(sheet);
        const edge=new Path2D();
        edge.moveTo(-232+curl,base);edge.quadraticCurveTo(22,base+curl,235+curl,base-curl);
        edge.quadraticCurveTo(73,base-.95*curl,-232+curl,base);
        g.fillStyle='#ffe5ac';g.fill(edge)
      }
      g.restore()
    }
    const shine=out(t,2.03,2.59);
    sparkle(168,-57,75*Math.sin(Math.PI*shine),paper,'#ffb626',shine*.68);
    sparkle(-167,62,47*Math.sin(Math.PI*shine),paper,'#ffb626',-shine)
  })
}
const censoredWord = (() => {
  const cells = {
    square: [
      '154340025441',
      '342252043153',
      '245532052432',
      '531441032545',
      '253253024253',
      '132440042531'
    ],
    word: [
      '13000000014000240000000',
      '25210000134000130021400',
      '25334532454024315245351',
      '34125524243345235415243',
      '25044254532052534251353',
      '13034221335132121405142',
      '00000000000000000003330'
    ]
  };
  const colors = ['#fffdf6','#d4d2c7','#aaa99e','#7b7a72','#4b4a44','#2a2a26'];
  const bank = {};
  for (const [style,rows] of Object.entries(cells)) {
    const width=rows[0].length, height=rows.length;
    const paths=colors.map(()=>[]);
    rows.forEach((row,y)=>[...row].forEach((v,x)=>{
      if (v!=='0') paths[Number(v)].push('M'+(x-width/2)+' '+(y-height/2)+'h1.04v1.04h-1.04Z');
    }));
    bank[style]={width,height,paths:paths.map(p=>p.length?new Path2D(p.join('')):null)};
  }
  return ({path},style,room,em) => {
    const square=style==='square';
    const {width,height,paths}=bank[style];
    const span=Math.min(room-(square?14:7),em*(square?3.05:4.2));
    const high=Math.min(em*(square ? .91 : .82),room*(square ? .23 : .25));
    const grid=new DOMMatrix([span/width,0,-.09*high/height,high/height,0,.4]);
    for (let i=1;i<paths.length;i++) {
      if (!paths[i]) continue;
      const layer=new Path2D();
      layer.addPath(paths[i],grid);
      path(layer,colors[i]);
    }
  };
})();

function lastClass(draw){
  const {t,l,v,group,text,measure,path,ink,smooth,out,sparkle,opacity}=draw;
  ticketHeading(draw);
  const japanese=l===2;
  const rows=v.slice(4,6).filter(Boolean).flatMap(s=>s.split('\n'));
  const line=rows.pop();
  rows.forEach((s,i)=>{
    const pop=smooth(t,1.92+.28*i,2.15+.28*i);
    opacity(pop,()=>text(s,0,60+30*i+6*(1-pop),17,600,ink,.115,.12))
  });
  const word='#VALUE!';
  const [before,after]=line.split(word);
  const size=[24,19,17][l];
  const left=measure(before,size,700),right=measure(after,size,700);
  const bold=Math.min(size,(295-left-right)*size/measure(word,size,900));
  const w=measure(word,bold,900)+15;
  const y=japanese?125:94,x=(left-right)/2;
  const start=japanese?2.52:2.06,arrive=start+.34;
  const enter=smooth(t,start,start+.19),impact=out(t,arrive,arrive+.14);
  const pop=Math.max(0,t-arrive-.14);
  const spring=Math.sin(pop*35)*Math.exp(-12*pop);
  opacity(enter,()=>group(x,y+5*(1-enter)+5*spring,0,1,()=>{
    text(before,-(w+left)/2-2,0,size,700,ink,.09,.28);
    text(after,(w+right)/2+2,0,size,700,ink,.09,.28);
    if(impact<=0)censoredWord(draw,l===1?'word':'square',w,size)
  }));
  if(impact<=0)return;
  const h=bold*.71;
  opacity(impact,()=>group(x,y-18*(1-impact)+3*spring,-.047-.17*(1-impact),1+.42*(1-impact)-.15*spring,()=>{
    group(-w/2,0,0,1,()=>{
      const rect='M1 '+(-h)+' h'+w+'l-2 '+(2*h)+'h-'+w+'Z';
      group(1.4,2.3,0,1,()=>path(rect,ink,2));
      path(rect,'#ee4526',2)
    });
    text(word,0,.5,bold,900,'#fffdf6',.08,.3)
  }));
  const a=out(t,arrive+.08,arrive+.61);
  for(const sign of [-1,1]){
    sparkle(x+sign*(w*.44+22*a),y-sign*(h+13*a),11*Math.sin(a*Math.PI),'#ffbc22',ink,.3*a)
  }
}

function spreadsheetScene({g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,pop,out}){
  const seam=[[-1,-63],[6,-52],[-5,-40],[3,-28],[-6,-18],[4,-8],[-4,1],[4,11],[-4,22],[7,34],[-1,46],[6,53],[0,63]];
  const {sin,cos,PI}=Math;
  function sheet(error){
    g.fillStyle='#f1fff6';g.fillRect(-104,-62,208,124);
    g.fillStyle='#198054';g.fillRect(-100,-59,200,20);
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){
      g.fillStyle=j%2?'#c4edce':'#92d7a8';
      g.fillRect(-100+51*i,-36+24*j,47,21)
    }
    path('M-103 -37V-62H-78Z','#dbffee',3);
    if(error>0)opacity(error,()=>group(0,-8,0,.74+.26*error,()=>{
      const p=new Path2D();p.roundRect(-81,-27,162,54,5);
      g.fillStyle='#fffef8';g.fill(p);g.lineWidth=3.5;g.strokeStyle='#c5301a';g.stroke(p);
      path('M63 -25H79V-9Z','#e64329');
      g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#c5301a';g.font='900 30px "Avenir Next",sans-serif';
      g.fillText('#VALUE!',0,-1)
    }))
  }
  function half(sign,arm){
    group(arm.x,arm.y,arm.angle,arm.size,()=>{
      const cut=new Path2D();
      cut.moveTo(sign*104,-62);
      for(const [x,y]of seam)cut.lineTo(x,y);
      cut.lineTo(sign*104,62);cut.closePath();
      g.save();g.clip(cut);sheet(0);
      const edge=new Path2D();
      for(const [x,y]of seam)edge.lineTo(x,y);
      g.strokeStyle='#fffdf6';g.lineWidth=20;g.stroke(edge);g.restore();
      g.lineWidth=5;g.strokeStyle=ink;g.stroke(cut)
    })
  }
  function actor(t,intoBadge){
    const arrive=out(t,0,.36),error=pop(t,.27,.51),notice=pop(t,.45,.67);
    const grit=smooth(t,.77,.94),wind=smooth(t,.76,1.16);
    const rip=smooth(t,1.07,1.37),leap=out(t,1.30,1.69),fling=out(t,1.37,1.82);
    const arc=sin(PI*fling);
    const shake=wind*(1-rip)*sin(91*t);
    const ground=403+4*(1-arrive)-14*notice+23*wind;
    const cy=ground-33*leap-45*sin(PI*leap)+2*fling*sin(11*t)+9*intoBadge;
    const hands=[-1,1].map(sign=>{
      const size=1-.29*fling;
      const angle=sign*(.125+.135*fling+.15*arc)+.06*fling;
      const x=sign*(8+76*fling+24*arc-8*intoBadge);
      const y=73-8*wind+5*notice+sign*1.7*shake-(122-10*sign)*fling-31*arc-13*intoBadge;
      const u=sign*(99-18*fling),v=-7+60*fling;
      return {sign,x,y,angle,size,hx:x+(u*cos(angle)-v*sin(angle))*size,hy:y+(u*sin(angle)+v*cos(angle))*size}
    });
    opacity(1-intoBadge,()=>oval(201,562,90-42*leap,9-4*leap,'#99522b47'));
    group(201+1.6*shake,cy,.034*(1-arrive)-.043*notice+.042*wind,1,()=>{
      for(const {sign,hx,hy} of hands){
        g.save();g.scale(sign,1);
        const x=51+37*leap-(sign>0?30:6)*intoBadge;
        const y=553-ground-(16-12*sign)*leap-17*intoBadge;
        path('M28 64Q25 118 '+x+' '+y,null,10);
        group(x,y,.1+leap*(sign===1?-.72:.84),1,()=>{
          path('M-22 9Q-19 -13 -1 -15Q23 -18 30 9Z','#ff7742',5);
          path('M-20 9H29',null,6)
        });
        path('M55 29Q'+(137+15*wind-34*fling)+' '+(116-78*fling)+' '+(sign*hx)+' '+hy,null,10);
        g.restore()
      }
      group(0,3*shake,-.062+.13*notice-.08*wind-.16*leap,1,()=>{
        path('M-72 -86L-51 -70L-34 -89L-14 -71L7 -88L27 -71L50 -89L71 -74Q78 4 68 87L47 70L27 86L8 71L-12 86L-32 71L-50 86L-70 72Q-64 1 -72 -86Z','#fffaf2',6);
        path('M-67 -77Q-58 9 -66 68L-52 78Q-56 4 -58 -71Z','#ffe6bf');
        const blink=smooth(t,.53,.58)*(1-smooth(t,.58,.65));
        if(leap>.29){
          path('M-43 -18Q-33 -42 -17 -22M15 -23Q28 -42 42 -20',null,6);
          path('M-24 -3Q-4 3 24 -2Q5 53 -24 -3Z','#ff765c',5);
        }else if(grit>.55){
          path('M-39 -37L-19 -28L-40 -23M40 -37L21 -29L40 -22',null,6);
          path('M-13 1Q1 -14 12 1',null,4)
        }else{
          for(const side of [-1,1])oval(side*28,-30+8*error,6.3,12*(1-.93*blink),ink);
          if(error>.7)oval(0,2,7,8,ink);
          else path('M-15 -3Q0 15 15 -3',null,5)
        }
        path('M-52 -8l11 -2M40 -9l11 -2',null,9,'#ff7245');
        path('M-42 46H43',null,6)
      });
      if(rip<1){
        group(0,hands[0].y+1.7*shake,shake*.021,1,()=>{
          const outline=new Path2D();outline.roundRect(-104,-62,208,124,4);
          const tip=-63+126*rip;
          const wedge=new Path2D();
          if(rip>0){
            for(const sign of [-1,1]){
              const side=seam.filter(([,y])=>y<=tip);
              if(sign>0)side.reverse();
              for(const [x,y] of side)wedge.lineTo(x+sign*(tip-y)*.125,y);
              if(sign<0)wedge.lineTo(0,tip)
            }
            wedge.lineTo(18,-72);wedge.lineTo(-18,-72);wedge.closePath()
          }
          g.save();
          const mask=new Path2D(wedge);mask.rect(-110,-70,220,140);g.clip(mask,'evenodd');
          g.save();g.clip(outline);sheet(error*(1-smooth(t,1.24,1.37)));g.restore();
          g.strokeStyle=ink;g.lineWidth=5;g.stroke(outline);
          if(rip>0){
            g.clip(outline);g.strokeStyle=paper;g.lineWidth=19;g.stroke(wedge);
            g.strokeStyle=ink;g.lineWidth=7;g.stroke(wedge)
          }
          g.restore();
          if(rip>0)sparkle(0,tip,14,'#ffdc30',ink,.4)
        })
      }else for(const hand of hands)half(hand.sign,hand);
      for(const {sign,hx,hy}of hands)group(hx,hy,sign*.21,1,()=>{
        g.scale(sign,1);
        path('M13 12C-2 24 -25 12 -18 -2Q-14 -7 -8 -4Q-23 -22 -2 -21C16 -21 26 -3 13 12Z',paper,5);
      });
      const surprise=notice*(1-smooth(t,.77,1));
      if(surprise>0)marks(78,-81,.34,1.18*surprise);
      if(wind>0&&leap<1)opacity(wind*(1-leap),()=>{
        for(const side of [-1,1])group(102*side,-38,.25*side,1,()=>{
          g.scale(side,1);path('M-3 -18Q6 -8 3 13M9 -22Q19 -10 16 5',null,4.1,'#e24423')
        })
      })
    })
  }
  return t=>{
    const fly=smooth(t,1.24,1.98),attack=sin(PI*fly);
    for(let i=0;i<13;i++){
      const x=201+cos(i*2.4)*fly*(145+i%4*34);
      const y=408+sin(i*2.4)*fly*208-68*attack+32*fly;
      if(attack>.01)group(x,y,fly*(i%2?4:-5)+i,attack,()=>{
        path('M-7 -13H7L10 7L4 6L-5 14Z',i%2?'#77dc99':paper,1.8);
        path('M-5 -5H6',null,2,'#21855d')
      })
    }
    const settle=smooth(t,1.86,2.19);
    group(201-6*settle,385,0,1-.185*settle,()=>{
      g.translate(-201,-385);actor(t,settle)
    });
    if(t>1.57){
      const z=pop(t,1.57,1.86)*(1-settle);
      sparkle(172,238,14*z);sparkle(72,453,12*z);sparkle(316,511,7*z);
      sparkle(295,248,7*z,ink,null)
    }
  }
}

const instantShutter=.58;
function instantCamera({g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,pop,out},[art]){
  const tau=Math.PI*2;
  function block(x,y,w,h,r,c,line=0){
    const p=new Path2D();p.roundRect(x,y,w,h,r);
    g.fillStyle=c;g.fill(p);
    if(line){g.strokeStyle=ink;g.lineWidth=line;g.stroke(p)}
  }
  function lens(t){
    const close=smooth(t,.523,.629)*(1-smooth(t,.663,.801));
    const focus=out(t,.06,.53);
    group(0,16,0,1,()=>{
      oval(0,7,69,69,ink);
      for(const [r,c]of [[70,ink],[65,'#676575'],[58,ink],[51,paper],[48,ink],[43,'#354465']])oval(0,0,r,r,c);
      for(let j=0;j<36;j++){
        group(0,0,j*tau/36+focus*.48,1,()=>{
          path('M0 -60V-63',null,j%3?1.7:2.8,j%3?'#292730':'#ffedbf')
        })
      }
      g.save();g.beginPath();g.arc(0,0,43,0,tau);g.clip();
      for(let j=0;j<6;j++)group(0,0,tau*j/6+close*.84+focus*.47,1,()=>{
        const r=25*(1-close);
        path('M-'+r+' 0L-55 -32L-5 -61L12 -51L-'+r*.46+' -'+r*.83+'Z',j%2?'#40567f':'#344360',1.6)
      });
      oval(0,0,27-24*close,27-24*close,'#1d1c2a');
      g.restore();
      oval(-14,-16,10,10,'#d3f6ff');
      oval(22,11,5,5,'#74ccfb');
      path('M-7 31Q6 35 16 29',null,3.5,'#ae9aea')
    })
  }
  function housing(t){
    const pressed=smooth(t,.43,.56)*(1-smooth(t,.69,.84));
    block(-139,-91,278,203,37,'#322e37',5);
    block(-139,-95,278,189,33,'#f0c692',5);
    block(-138,-94,276,172,32,paper,4);
    path('M-135 8H135V64Q135 91 107 91H-108Q-135 91 -135 63Z','#ffb725');
    path('M-135 8H135V56Q135 76 120 76H-119Q-135 76 -135 54Z','#ffdd4c');
    path('M-138 7H138',null,4.5);
    block(55,-76,61,47,12,ink);
    block(61,-70,49,35,7,'#48495c');
    block(64,-67,43,25,4,'#30314a');
    path('M68 -45V-62H86',null,4,'#a5e1ff');
    block(-117,-73,64,35,9,ink);
    block(-112,-68,54,25,4,'#cceafb');
    for(let i=0;i<5;i++)block(-108+10*i,-67,6,22,2,t>.61?'#fffffa':'#94bfd6');
    for(const [i,c]of ['#ff5532','#ffad1d','#ffde28','#51bd8b','#359fe5'].entries())block(-20+i*8,-93,8.4,40,0,c);
    oval(93,33,9,9,ink);oval(93,33,5.6,5.6,t<.53?'#ff7452':'#53d295');
    for(let i=0;i<3;i++)block(76,53+i*7,34,3,1.5,ink);
    oval(-96,31,23,23,ink);
    group(-96,23+6*pressed,0,1,()=>{
      oval(0,0,23,23,ink);oval(0,0,18,18,'#ce3823');oval(0,-3,17,15,'#ff6440');
      path('M-12 -7Q-9 -13 -2 -13',null,3.6,'#ffdab2')
    });
    lens(t);
    const light=1-smooth(t,.657,.96);
    if(t>=instantShutter&&light>0){
      const d=out(t,instantShutter,.663);
      const p=d*light;
      opacity(p,()=>group(-85,-55,0,1,()=>{
        const bloom=g.createRadialGradient(0,0,14,0,0,146);
        bloom.addColorStop(0,'#ffffff');bloom.addColorStop(1,'#ffeba600');
        g.fillStyle=bloom;g.fillRect(-152,-152,304,304);
        sparkle(0,0,48*d,'#fff',null,.22);
        for(let i=0;i<9;i++)group(0,0,i*tau/9+.18,1,()=>{
          const r=48+62*d;
          path('M-4 -21L-1 -'+r+'L4 -27Z',paper)
        })
      }))
    }
  }
  return t=>{
    const click=instantShutter+.079;
    const recoil=pop(t,click-.04,click+.057)*(1-smooth(t,click+.044,click+.21));
    const rise=out(t,0,.36),feed=smooth(t,.76,1.56);
    const tilt=-.11*(1-rise)+.043*recoil;
    const fall=smooth(t,1.54,2.04),free=out(t,1.54,2.23);
    const y=393+47*(1-rise)+12*recoil+162*feed;
    const fly=fall*fall;
    const printScale=.44+(mountScale*294/1024-.44)*smooth(t,2.02,2.35);
    opacity(1-fall,()=>oval(201,y+149,95+9*recoil,9,'#a8542b48'));
    group(201-76*fly,y+481*fly,tilt+.36*fly,1,()=>{
      block(-117,-109,234,38,15,'#6a6367',5);block(-106,-103,212,17,6,ink);
    });
    if(feed>0)group(201,y+10-221*feed+41*free-32*Math.sin(Math.PI*free),-.153*free-.16*Math.sin(Math.PI*free),printScale,()=>{
      if(feed<1){
        g.beginPath();g.rect(-241,-260,482,260-(109-221*feed)/printScale);g.clip()
      }
      instantPrint(g,art,smooth(t,1.06,1.73),pop(t,1.67,1.96))
    });
    if(fall<1)group(201-76*fly,y+481*fly,tilt+.36*fly,1,()=>housing(t));
    opacity(.43*smooth(t,.58,.657)*(1-smooth(t,.657,.8)),()=>{
      g.fillStyle=paper;
      if(g.canvas.wide){
        g.resetTransform();
        g.fillRect(0,0,g.canvas.width,g.canvas.height)
      }else g.fillRect(0,0,402,874)
    });
    const z=pop(t,1.68,1.94);
    if(z>0){
      const light=z*(1-smooth(t,2.08,2.31));
      sparkle(79,354,13*light,paper,ink,-.12+free*.25);
      sparkle(108,502,6*light,ink,null);
      sparkle(318,419,9*light,paper,ink);
      marks(293,254,.32,light)
    }
  }
}

const paperOrder=['01','15','19','20','25'];
Object.assign(stories,{
  '01':sample('basic',{
    assets:['sessi-01.png','freedom.svg'],
    delay:1.28,intro:spreadsheetScene,mount:paperMount,arrival:paperArrival,bloom:.58,
    sound:{file:'tear.wav',at:1.03,label:'撕纸声',note:'撕纸声跟着裂口走。'},
    build:([art,field])=>illustration([art,painted(field)],650,632,553),
    emphasis:['一点也不怀念','Not even a little','これっぽっちも'],
    inscription:draw=>inscription(draw,.55),
    lines:[
      ['再见了，所有的Excel','首次正式记课','怀念那些余额还剩 #VALUE! 元的日子。','骗你的，一点也不怀念。'],
      ['Goodbye, all of Excel.','Logged your first lesson in your own ledger','I miss the days when the balance\nwas #VALUE! dollars.','Kidding. Not even a little.'],
      ['さようなら、全てのExcel。','自分の帳簿に初めてレッスンを記録する','残高が「#VALUE! 円」だった\nあの頃が懐かしいなあ。','……うそ。これっぽっちも。']
    ]
  }),
  '15':sample('rare',{
    assets:['sessi-15.png','new-year.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],...januaryPose,january),
    emphasis:['百玩不厌','every eye roll','飽きないなあ'],
    detail:turnTheYear,inscription:draw=>inscription(draw,.32),
    lines:[
      ['上节课还是去年','同一位学生在 12 月和次年 1 月都上过课','“来，先复习一下去年学的内容。”','这个梗真是百玩不厌'],
      ['Haven’t Seen You\nSince Last Year!','Taught the same student in December\nand the following January','“Okay, who remembers what\nwe learned last year?”','Worth every eye roll.'],
      ['前回の授業は去年です','12月と翌年1月に同じ生徒を教える','「じゃ、まずは去年習ったところの復習から」','これ、毎年言っても飽きないなあ。']
    ]
  }),
  '19':sample('rare',{
    assets:['sessi-19.png'],build:hundredDays,
    delay:1.44,intro:instantCamera,mount:paperMount,arrival:paperArrival,bloom:0,
    sound:{file:'shutter.wav',at:instantShutter},
    emphasis:['奶瓶','Where’s my crown?','哺乳瓶'],
    inscription:draw=>inscription(draw,.32),
    lines:[
      ['百日留念','累计授课 100 天','上次拍百日纪念照的时候\n我手里拿着的还是奶瓶',''],
      ['100 Days Smarter','Taught on 100 different days','In kindergarten, I got a paper crown\nfor making it to day 100.','Where’s my crown?'],
      ['百日祝い、ふたたび','レッスン日数が通算100日に到達','前の百日写真じゃ、ピースの代わりに\n哺乳瓶を握ってたなあ。','']
    ]
  }),
  '20':sample('epic',{
    assets:['sessi-20.png','daybook.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],618,607,704,lastPage),
    emphasis:['你有休息','a day off','休んでますよね'],
    inscription:draw=>inscription(draw,.4),
    lines:[
      ['全年无休','累计授课 365 天，可跨年、无须连续','我可没说要连续啊。','……你有休息的吧？'],
      ['Open 365','Taught on 365 days, not necessarily\nin a row or in the same year','I never said they had to be in a row.','…You did take a day off, right?'],
      ['年中無休','レッスン日数が通算365日に到達\n（年をまたいでも、飛び飛びでもOK）','連続で、とは言ってませんよ。','……ちゃんと休んでますよね？']
    ]
  }),
  '25':sample('rare',{
    assets:['sessi-25.png','dismissal.svg'],
    build:([art,field])=>illustration([art,painted(field)],685,638,601),
    inscription:lastClass,
    lines:[
      ['今年的13班就上到这里','12 月 31 日上课并记课','再 #VALUE! 的见！',''],
      ['That’s a Wrap for the Year','Logged a lesson taught on December 31','Class is dis-#VALUE!-missed!',''],
      ['これにて仕事納め！','12月31日のレッスンを記録する','お疲れさまでした〜！','（今年はもう働かねえぞ、\n#VALUE! ーーーッ！）']
    ]
  })
})

const milestoneOrder=['02','03','05','06','07','10','11','14'];
function chalkFifty(g){
  g.save();
  g.translate(328,384);g.rotate(-.103);
  const figures=new Path2D('M-12 -81L-109 -82L-131 0C-64 -34 0 -3 -33 57Q-78 111 -146 64 M108 -79C25 -102 -22 70 53 79C112 93 172 -57 108 -79Z');
  g.lineWidth=32;g.strokeStyle='#fffde7';g.stroke(figures);
  g.lineWidth=13;g.strokeStyle='#ffde4c';g.stroke(new Path2D('M-145 119Q-47 96 44 108'));
  g.lineWidth=10;g.stroke(new Path2D('M164 -66l21 -23 M174 -30l30 -8'));
  g.restore()
}
const partnerPose=[697,630,648];
function highFive({g,group,opacity,sparkle,smooth,out,paper,ink},t){
  const dt=t-1.45;
  if(dt<=0||dt>=.89)return;
  const [size,x,y]=partnerPose, k=size/1254*294/1024;
  group((643-x)*k,(384-y)*k,0,1,()=>{
    const flash=smooth(dt,0,.08)*(1-smooth(dt,.09,.42));
    opacity(flash,()=>{
      const glow=g.createRadialGradient(0,0,0,0,0,39);
      glow.addColorStop(0,'#fffcec');glow.addColorStop(.43,'#fff594bc');
      glow.addColorStop(1,'#ffcf3400');g.fillStyle=glow;g.fillRect(-40,-40,80,80)
    });
    const ray=out(dt,0,.36);
    opacity(1-ray,()=>{
      g.beginPath();g.arc(0,0,7+ray*30,0,2*Math.PI);
      g.lineWidth=5-4*ray;g.strokeStyle=paper;g.stroke()
    });
    sparkle(0,0,19*flash,'#ffd536',ink,.22*ray);
    sparkle(0,0,13*flash,paper,null,.22*ray);
    for(const [start,dx,dy,r] of [[.035,-27,-32,8],[.09,23,-27,10],[.16,-3,-32,6],[.19,2,37,5]]){
      const u=dt-start;
      if(u<=0||u>.65)continue;
      const p=out(u,0,.55),a=smooth(u,0,.14)*(1-smooth(u,.24,.65));
      sparkle(dx*p,dy*p+14*u*u,r*a,paper,'#9e4c17',.48*p-.25)
    }
  })
}
Object.assign(stories,{
  '02':sample('basic',{
    assets:['sessi-02.png','first-steps.svg'],
    build:([art,field])=>illustration([art,painted(field)],646,590,664),
    emphasis:['试试','trying','試してみる'],inscription,
    lines:[
      ['初出茅庐','累计授课 10 节','咦，都十节了？','我本来就想试试这玩意儿来着。'],
      ['Getting My Feet Wet','Taught 10 lessons','Wait, ten lessons already?','I was just trying this thing out.'],
      ['先生、はじめました','通算10コマ教える','えっ、もう10コマ？','ちょっと試してみるだけのつもりだったのに。']
    ]
  }),
  '03':sample('rare',{
    assets:['sessi-03.png','chalk.svg'],
    build:([art,room])=>illustration([art,painted(room)],591,604,648,chalkFifty),
    emphasis:['萌新教师','rookie era','新人卒業'],inscription,
    lines:[
      ['渐入佳境','累计授课 50 节','50节啦，已经不再是萌新教师啦！',''],
      ['Hitting My Stride','Taught 50 lessons','Fifty lessons!','I’m officially out of my rookie era.'],
      ['そろそろ一人前','通算50コマ教える','50コマかあ。これで新人卒業ってことで！','']
    ]
  }),
  '05':sample('epic',{
    assets:['sessi-05.png','orchard.svg'],
    build:([art,garden])=>illustration([art,painted(garden)],689,594,652),
    emphasis:['名师出高徒','who taught','誰に教わった'],inscription,
    lines:[
      ['桃李满园','累计授课 500 节','懂不懂什么叫名师出高徒啊',''],
      ['Look Who’s Blooming','Taught 500 lessons','My students are brilliant.','Wonder who taught ’em.'],
      ['教え子、花ざかり','通算500コマ教える','いやあ、みんな優秀だなあ。','いったい誰に教わったんだろうねえ。']
    ]
  }),
  '06':sample('epic',{
    assets:['sessi-06.png','curtain-call.svg'],
    build:([art,stage])=>illustration([art,painted(stage)],662,588,622),
    emphasis:['有点开心','smiling','ちょっとうれしい'],inscription:draw=>inscription(draw,.36),
    lines:[
      ['千课名师','累计授课 1,000 节','我做的 App 居然陪你上了一千节课。','嘿嘿，有点开心。'],
      ['Take a Bow','Taught 1,000 lessons','You’ve taught a thousand lessons\nwith this little app I made.','I can’t stop smiling.'],
      ['千コマの達人','通算1,000コマ教える','自分で作ったアプリが、\n先生と一緒にもう1,000コマ。','へへっ、ちょっとうれしい。']
    ]
  }),
  '07':sample('legend',{
    assets:['sessi-07.png','summit.svg'],
    build:([art,field])=>illustration([art,painted(field)],638,650,724),
    emphasis:['猛','THOUSAND','すごすぎる'],inscription,
    lines:[
      ['一代宗师','累计授课 5,000 节','哇这也太猛了吧',''],
      ['Grandmaster','Taught 5,000 lessons','Five THOUSAND?! Okay, wow.',''],
      ['大師匠','通算5,000コマ教える','いや、5,000コマはすごすぎるって','']
    ]
  }),
  '10':sample('rare',{
    assets:['sessi-10.png','lakeside.svg'],
    build:([art,field])=>illustration([art,painted(field)],660,626,698),
    emphasis:['老时间','Same time','いつもの時間'],inscription:draw=>inscription(draw,.35),
    lines:[
      ['老朋友','累计为同一位学生上课 30 节','刚认识那会儿，\n约个课得客客气气打两行字。','现在就仨字——“老时间？”'],
      ['Old Friends','Taught 30 lessons to the same student','I used to start every scheduling text\nwith “Would you happen to be free…”','Now it’s just “Same time?”'],
      ['気心の知れた仲','同じ生徒を通算30コマ教える','最初は次のレッスンの日取りを決めるにも、\nあんなにかしこまってたのに。','今じゃ「いつもの時間で？」']
    ]
  }),
  '11':sample('epic',{
    assets:['sessi-11.png','partners.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],...partnerPose),detail:highFive,
    emphasis:['一挑眉','One raised eyebrow','眉をちょいっ'],inscription,
    lines:[
      ['最佳拍档','累计为同一位学生上课 100 节','现在我只要一挑眉，','就能省下三分钟的讲解。'],
      ['Dynamic Duo','Taught 100 lessons to the same student','One raised eyebrow just saved me','three minutes of explaining.'],
      ['名コンビ','同じ生徒を通算100コマ教える','今じゃ眉をちょいっと上げるだけで、','3分かかる説明が省ける。']
    ]
  }),
  '14':sample('rare',{
    assets:['sessi-14.png','welcome.svg'],
    build:([art,field])=>illustration([art,painted(field)],666,622,632),
    emphasis:['最近怎么样','how’ve you been','最近どう'],inscription,
    lines:[
      ['好久不见','同一位学生隔了至少 90 天再次上课','今天得给“最近怎么样”多留几分钟。',''],
      ['Long Time No See','Taught the same student again\nafter a break of at least 90 days','Better leave a few extra minutes','for “So, how’ve you been?”'],
      ['お久しぶり！','90日以上の間を空けて同じ生徒を再び教える','今日は「最近どう？」の時間、','多めに取っとこ。']
    ]
  })
})

function sevenDays(g){
  const dates=[
    [242,929,-.14,'#fc6a55','M-9-14L1-21V21'],
    [368,913,-.08,'#ff9b37','M-14-13C-10-30 22-23 10-4L-13 21H15'],
    [494,910,.06,'#f8bf27','M-12-19H12L-4-1C21-4 17 32-12 18'],
    [667,907,-.10,'#5dc676','M3-19L-15 8H16M9-16V21'],
    [777,904,.03,'#43c7cf','M13-20H-10L-13 1C13-13 26 25-10 20'],
    [887,909,.08,'#5b87f5','M9-22C-13-14-24 22 0 22C18 22 17-10-12 1'],
    [993,920,.13,'#b684ef','M-13-20H14L-6 21']
  ];
  for(const [x,y,tilt,color,number] of dates){
    g.save();g.translate(x,y);g.rotate(tilt);
    g.fillStyle=color;g.beginPath();g.roundRect(-44,-54,88,98,11);g.fill();
    g.fillStyle='#fff6e7';g.beginPath();g.roundRect(-38,-29,76,67,6);g.fill();
    g.translate(0,5);g.strokeStyle='#34272a';g.lineWidth=12;
    g.stroke(new Path2D(number));g.restore()
  }
}

function animatedPlate(rim,end,paint){
  const frame=badgeLayer(()=>{}),g=frame.getContext('2d');
  return t=>{
    if(t>=end)return;
    g.clearRect(0,0,1024,1024);
    g.save();g.beginPath();g.arc(512,512,384,0,2*Math.PI);g.clip();
    paint(g,t);g.restore();g.drawImage(rim,0,0);
    return frame
  }
}
const cakePose=[604,609,633];
function candlelight(g,t=0){
  const fade=Math.max(0,Math.min(1,(4.6-t)/.95));
  const flicker=fade*fade*(3-2*fade);
  for(const [x,phase] of [[410,0],[851,2.4]]){
    const u=t*6.7+phase,wind=Math.sin(u)+.36*Math.sin(2.4*u);
    const height=(x===410?.9:1)+flicker*(.10*Math.sin(1.72*u)+.038*Math.sin(3*u));
    g.save();g.translate(x,520);
    g.rotate(.16*flicker*wind);g.scale(1,height);
    const glow=g.createRadialGradient(0,-26,1,0,-26,94);
    glow.addColorStop(0,'#ffb215e6');glow.addColorStop(.45,'#ffcb3872');
    glow.addColorStop(1,'#ffb52b00');g.fillStyle=glow;g.fillRect(-96,-123,192,192);
    g.fillStyle='#ffc72b';g.strokeStyle='#c53917';g.lineWidth=8;
    const fire=new Path2D('M-2 1C-33-2-24-31 4-63C7-40 32-19 16-5Q10 2-2 1Z');
    g.fill(fire);g.stroke(fire);
    g.fillStyle='#fffbd8';g.fill(new Path2D('M0-4C-17-6-7-24 1-32Q20-6 0-4'));
    g.restore()
  }
}
function anniversary([art,room]){
  return illustration([art,painted(room)],...cakePose,g=>candlelight(g,4.6))
}
function warmCandles({assets:[art],backing,rim}){
  const bare=mountedSubject(art,...cakePose),[size,x,y]=cakePose,k=size/art.naturalWidth;
  const lit=badgeLayer(()=>{}),light=lit.getContext('2d');
  return animatedPlate(rim,4.6,(g,t)=>{
    light.clearRect(0,0,1024,1024);light.drawImage(bare,0,0);
    light.save();light.translate(512-x*k,512-y*k);light.scale(k,k);
    candlelight(light,t);light.restore();
    g.drawImage(backing,0,0);g.drawImage(lit,0,0)
  })
}

function fireworks(g,t){
  const tau=Math.PI*2;
  const dot=(x,y,r,c)=>{
    g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()
  };
  function ray(x,y,dx,dy,color,width){
    g.beginPath();g.moveTo(x,y);g.lineTo(dx,dy);
    g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  for(const [x,y,r,start,color,light,n] of [
    [301,376,85,1.43,'#ff6e83','#ffefb8',11],
    [723,378,89,1.83,'#38e5f0','#ddffdc',12],
    [512,272,96,2.22,'#ffb02f','#fff589',14]
  ]){
    const elapsed=t-start;
    if(elapsed<-.41)continue;
    g.save();g.translate(x,y);
    if(elapsed<0){
      const k=-elapsed/.41;
      for(let j=0;j<7;j++){
        const p=k+.034*j;
        dot((512-x)*.5*p**2,(604-y)*p**1.35,7-j*.83,j<2?'#fffdea':color)
      }
    }else{
      const p=Math.min(1,elapsed/.87),u=1-(1-p)**4;
      const flare=Math.max(0,1-elapsed/.46);
      const bloom=g.createRadialGradient(0,0,0,0,0,r*1.14);
      bloom.addColorStop(0,light);bloom.addColorStop(.2,color+'91');bloom.addColorStop(1,color+'00');
      g.save();g.globalAlpha=.58*flare+.28;g.fillStyle=bloom;g.fillRect(-130,-130,260,260);g.restore();
      for(let i=0;i<n;i++){
        const angle=tau*i/n+x,dx=Math.cos(angle),dy=Math.sin(angle);
        const tip=r*u*(.91+.09*Math.cos(7*i))*(1+.12*Math.sin(p*Math.PI));
        const tail=tip*(.12+.44*u),drop=p*p*14;
        ray(dx*tail,dy*tail+drop*.35,dx*tip,dy*tip+drop,color,11);
        ray(dx*tip*.87,dy*tip*.87+drop,dx*tip,dy*tip+drop,light,8);
        const a=angle+Math.PI/n;
        ray(Math.cos(a)*tip*.2,Math.sin(a)*tip*.2,Math.cos(a)*tip*.57,Math.sin(a)*tip*.57+drop*.28,light,7);
        dot(Math.cos(a)*r*u*1.07,Math.sin(a)*r*u*1.07+drop,4.7+flare*3,i%2?color:light)
      }
      dot(0,0,9+19*flare*flare,'#fffbe9')
    }
    g.restore()
  }
}
function newYearSky([art,city]){
  const sky=badgeLayer(g=>{g.drawImage(city,0,0);fireworks(g,3.1)},true);
  return illustration([art,sky],464,600,411)
}
function newYearShow({assets:[,city],subject,rim}){
  const skyline=painted(city);
  return animatedPlate(rim,3.1,(g,t)=>{
    g.drawImage(skyline,0,0);fireworks(g,t);g.drawImage(subject,0,0)
  })
}

const holidayOrder=['13','16','17','21','22','23','24','26'];
const bouquet=copy=>sample('rare',{
  assets:['sessi-24.png','flowers.svg'],
  build:([art,room])=>illustration([art,painted(room)],646,617,645),
  inscription:draw=>inscription(draw,.22),...copy
});
const worldTeachersDay=bouquet({
  emphasis:['看不见路','can’t see a thing','前が見えない'],
  lines:[
    ['今天我最大','世界教师日（10 月 5 日）上课并记课','世界教师日快乐！','快帮忙接一下花，Sessi 看不见路了！'],
    ['My Day to Shine','Logged a lesson taught on\nWorld Teachers’ Day (October 5)','Happy World Teachers’ Day!','Quick, grab some of these flowers!\nSessi can’t see a thing!'],
    ['今日は先生が主役！','世界教師デー（10月5日）の\nレッスンを記録する','10月5日は世界教師デー。先生、いつもありがとう！','あっ、誰か花束を半分持って！　\nSessi、前が見えないって！']
  ]
});
Object.assign(stories,{
  '13':sample('legend',{
    assets:['sessi-13.png','birthday.svg'],
    build:anniversary,motion:warmCandles,
    emphasis:['进步','a thing or two','上達'],inscription:draw=>inscription(draw,.38),
    lines:[
      ['又陪你长大了一岁','与同一位学生的授课跨度满 2 年','翻了翻两年前的教案。','哼，我也进步了不少嘛'],
      ['Another Candle on the Cake','Taught the same student at least\n2 years after their first lesson','Just dug up my lesson plans\nfrom two years ago.','Huh. Guess I’ve learned a thing or two myself.'],
      ['ろうそく、もう1本','同じ生徒の初回レッスンから\n直近のレッスンまでが2年以上','2年前の教案をめくってみた。','ふふん、こっちもなかなか上達してるじゃん。']
    ]
  }),
  '16':sample('basic',{
    assets:['sessi-16.png','day-night.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],682,641,635),
    emphasis:['讲到“早上好”','to… “Good morning!”','次の「おはようございます」'],inscription:draw=>inscription(draw,.28),
    lines:[
      ['上了一整天的课','累计授课 24 小时','把这些课连起来，','我能从“早上好”一直讲到“早上好”。'],
      ['Around the Clock','Taught for a total of 24 hours','Put those lessons back to back and\nI could teach from “Good morning!”','all the way to… “Good morning!”'],
      ['まる一日分の授業','通算24時間教える','全部つなげたら、\n「おはようございます」から','次の「おはようございます」までしゃべれるな。']
    ]
  }),
  '17':sample('rare',{
    assets:['sessi-17.png','night-desk.svg'],
    build:([art,desk])=>illustration([art,painted(desk)],610,627,701,sevenDays),
    emphasis:['一次性休掉','one big vacation','まとめて'],inscription,
    lines:[
      ['上了一星期的课','累计授课 168 小时','那我能不能把课间休息也攒起来，','一次性休掉啊？'],
      ['A Week’s Worth','Taught for a total of 168 hours','Can I save up all those breaks\nbetween lessons and take them','as one big vacation?'],
      ['まる一週間分の授業','通算168時間教える','休み時間も貯めといて、','まとめて取れたりしませんかね？']
    ]
  }),
  '21':sample('basic',{
    assets:['sessi-21.png','rainbow.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],647,628,658),
    emphasis:['哪天加班','work overtime','残業する曜日'],inscription:draw=>inscription(draw,.27),
    lines:[
      ['排课小能手','周一至周日各上过至少一次课，可以跨周','自由职业者的自由主要体现在','可以自由选择哪天加班'],
      ['Flexible Hours','Taught on all 7 days of the week\n(different weeks count)','The “free” in “freelance” means I’m free','to pick which days I work overtime.'],
      ['時間割の達人','月曜から日曜まで全曜日にレッスンを行う\n（別々の週でもOK）','フリーランスの「フリー」って、','残業する曜日を自由に選べるってことか。']
    ]
  }),
  '22':sample('legend',{
    assets:['sessi-22.png','lucky-field.svg'],
    build:([art,field])=>illustration([art,painted(field)],637,597,609),
    emphasis:['大后年也放','the year after that','その次の年も'],inscription:draw=>inscription(draw,.33),
    lines:[
      ['四年一遇','2 月 29 日上课并记课','明年今天给你放假！','后年也放！大后年也放！'],
      ['Once Every Four Years','Logged a lesson taught on February 29','You get this day off next year!','And the year after!\nAnd the year after that!'],
      ['4年に一度','2月29日のレッスンを記録する','来年の今日はお休み！','再来年も！　その次の年も！']
    ]
  }),
  '23':sample('rare',{
    assets:['sessi-23.png','midnight.svg'],
    build:newYearSky,motion:newYearShow,
    emphasis:['一天都没休过','every single day','一日も休んでない'],inscription,
    lines:[
      ['新年第一课','1 月 1 日上课并记课','今年到现在，我一天都没休过。',''],
      ['First Lesson of the Year','Logged a lesson taught on January 1','I’ve worked every single day this year.',''],
      ['授業初め','1月1日のレッスンを記録する','今年、まだ一日も休んでないんだよね。','']
    ]
  }),
  '24':bouquet({
    emphasis:['看不见路','deserve flowers','花束を'],
    lines:[
      ['今天我最大','中国教师节（9 月 10 日）上课并记课','教师节快乐！','快帮忙接一下花，Sessi 看不见路了！'],
      ['My Day to Shine','Logged a lesson taught on\nTeachers’ Day in China (September 10)','September 10 is Teachers’ Day in China!','Sessi thinks you deserve flowers too.'],
      ['今日は先生が主役！','中国の教師の日（9月10日）の\nレッスンを記録する','9月10日は中国の教師の日。','Sessiが中国から、\n先生にも花束を届けに来ました！']
    ]
  }),
  '26':sample('epic',{
    assets:['sessi-26.png','orbit.svg'],
    build:([art,sky])=>illustration([art,painted(sky)],666,582,637),
    emphasis:['只有我','I mean me','私ひとり'],inscription:draw=>inscription(draw,.45),
    lines:[
      ['Hello World','用过 2 种不同货币记账','我司目前已开展跨国业务。','我司目前只有我。'],
      ['Hello World','Recorded transactions in\n2 different currencies','Our company has officially gone global.','By “our company,” I mean me.'],
      ['Hello World','2種類の通貨で記帳する','弊社、このたび海外進出を果たしました。','なお、社員は私ひとりです。']
    ]
  })
})

const sealTime=3.24;
function supportNote(draw,founder){
  ticketHeading(draw);
  const {t,l,v,text,measure,group,opacity,smooth,out,ink,yellow,path,emphasis}=draw;
  const thanks=v[4].split('\n'),joke=v[5].split('\n');
  const fit=(rows,n,w)=>Math.min(n,...rows.map(s=>312*n/measure(s,n,w)));
  const size=fit(thanks,l===2?16.5:18,600);
  const top=founder?joke.length===2?51:55:54;
  const leading=founder?thanks.length===2?25:joke.length===2?20:23:24;
  thanks.forEach((s,i)=>{
    const a=smooth(t,1.95+.28*i,2.16+.28*i);
    opacity(a,()=>text(s,0,top+leading*i+6*(1-a),size,600,ink,.102,.1))
  });
  const start=founder?sealTime:3.08;
  const a=founder?out(t,start,start+.14):smooth(t,start,start+.23);
  const small=fit(joke,founder?l===2?13.5:15:17,600);
  if(!founder&&emphasis){
    const s=joke[0],width=measure(emphasis,small,600)+6;
    const x=measure(s.slice(0,s.indexOf(emphasis)),small,600)-measure(s,small,600)/2-3;
    const u=out(t,start+.16,start+.48);
    if(u>0)group(x,141,0,1,()=>{
      const w=u*width;
      path('M-2 -4 Q'+w*.49+' -9 '+w+' -6 L'+(w-1)+' 3 Q'+w*.53+' 1 0 4Z',yellow)
    })
  }
  joke.forEach((s,i)=>opacity(a,()=>text(s,0,(joke.length===2?119+20*i:133)+5*(1-a),
    small,600,founder?'#6a4c42':ink,.104,.12)));
  if(founder)stamp(draw,t-sealTime)
}

function stamp({group,path,opacity,out,smooth,sparkle,ink},dt){
  if(dt<-.31)return;
  const red='#cf332e',x=134,y=-112;
  if(dt>=0)group(x,y,-.23,.94+.13*Math.exp(-16*dt),()=>{
    const circle=r=>'M'+r+' 0a'+r+' '+r+' 0 1 1 -'+2*r+' 0a'+r+' '+r+' 0 1 1 '+2*r+' 0';
    path(circle(28),null,2.8,red);path(circle(23.8),null,1.1,red);
    path('M-13-16L-6-12L0-16L6-12L13-16V16L6 12L0 16L-6 12L-13 16Z',null,2.2,red);
    path('M-10-6H-1Q-1 1-5 1T-10-6M1-6H10Q10 1 6 1T1-6',red);
    path('M-2-5H2M-5 5Q0 10 5 5',null,2,red);
    for(const sign of [-1,1])sparkle(sign*18,0,3.1,red,null);
    path('M-25-16l4 2M12 28l2-4M-18 15l-1 2M22-13l1-2',null,1.2,'#fffdf6');
  });
  const impact=smooth(dt,-.22,0),up=out(dt,.09,.36);
  if(dt<.36)opacity(smooth(dt,-.31,-.2)*(1-up),()=>{
    group(x+19*(1-impact)+31*up,y-112*(1-impact)-100*up,.24-.35*impact+.33*up,1.16-.16*impact,()=>{
      path('M-13-13Q-9-26-17-40C-33-64 33-64 17-40Q9-26 13-13Z','#ac472c',3.3);
      path('M-12-46Q-9-52 1-51',null,4.5,'#ffcf83');
      path('M-32-16H32Q37-15 37-9V3H-37V-9Q-37-15-32-16Z','#f19236',3.1);
      path('M-31-10H16',null,3.2,'#ffdc81');
      path('M-35 4H35V11H-35Z',red,3,ink)
    })
  });
  if(dt>0&&dt<.5){
    const r=out(dt,0,.34);
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7;
      const d=30+12*r;
      sparkle(x+d*Math.cos(a),y+d*Math.sin(a),Math.sin(Math.PI*dt/.5)*(i%2?4:7),red,null,a)
    }
  }
}

const bowlHold=1.2, bowlHit=1.68;
const bowlTransform=()=>{
  const [size,cx,cy]=bowlPose;
  const s=294/1024*size/1254;
  return {s,x:201-cx*s,y:294-cy*s}
};
function inBowl(x,y){
  const m=bowlTransform();
  const u=(x-m.x)/m.s,v=(y-m.y)/m.s;
  return ((u-623)/384)**2+((v-855)/241)**2<=1
}
function mealDetails(lang){
  const copy=stories['30'].lines[lang].slice();
  copy[0]=['成就详情','Badge details','実績の詳細'][lang];
  copy[6]=['完成','Done','完了'][lang];
  return copy
}
function dinnerScene({g,group,opacity,oval,path,sparkle,marks,ink,paper,smooth,out},assets,origin){
  const drum=assets[2],m=bowlTransform();
  const sheet=document.createElement('canvas');
  sheet.width=804;sheet.height=1748;
  sheet.nativeControls=g.canvas.nativeControls;
  const empty=assemble(origin.backing,badgeLayer(()=>{}),origin.rim);
  const base=animation(sheet,{...origin,medal:empty},{...stories['30'],lines:[0,1,2].map(mealDetails)});
  const face=origin.assets[0];
  const front=new Path2D('M238 758L236 726L244 692Q271 660 343 644C476 596 763 596 884 639Q955 659 986 690L1003 737L1004 758Q1050 770 1048 829L1064 963L792 1066L733 1087H512L420 1068L178 956L171 824L200 790Z');
  const paperHead=new Path2D('M0 0H1254V550H971L963 675H304L286 550H0Z');
  const edge=new Path2D('M-1600 -2600H2900V700H947C947 795 299 801 299 700H-1600Z');
  let cachedLang;
  function meal(pressure,shake){
    const dx=16*shake;
    g.save();g.translate(m.x,m.y);g.scale(m.s,m.s);
    g.strokeStyle='#352219';g.lineWidth=50;
    g.beginPath();g.moveTo(310,585);g.bezierCurveTo(220,618,176+dx*.65,739,237+dx,806);
    g.moveTo(947,585);g.bezierCurveTo(1043,622,1073+dx*.65,739,1005+dx,806);
    g.moveTo(552,1060);g.lineTo(553,1108);g.moveTo(684,1060);g.lineTo(683,1108);g.stroke();
    g.save();g.clip(paperHead);g.drawImage(face,0,0);g.restore();
    g.drawImage(face,0,1090,1254,164,0,1090,1254,164);
    g.translate(dx,0);
    g.save();g.clip(front);g.drawImage(face,0,0);g.restore();
    if(pressure>0){
      const shine=g.createRadialGradient(623,888,15,623,888,272);
      shine.addColorStop(0,'#fffbc6');shine.addColorStop(.5,'#ffe77793');shine.addColorStop(1,'#ffb12200');
      opacity(.75*pressure,()=>oval(623,888,272,244,shine))
    }
    g.restore()
  }
  function falling(t,hit){
    if(t<bowlHold)return;
    const elapsed=t-bowlHit;
    const u=Math.min(1,(t-bowlHold)/(bowlHit-bowlHold));
    const hop=elapsed>0?Math.sin(Math.min(1,elapsed/.24)*Math.PI):0;
    const y=-76+u*u*376-7*hop+hit*2;
    const angle=-.29+.58*u+.12*hop;
    const x=202+41*(1-u)+6*hop;
    const side=162-56*u;
    if(u<1)for(let i=0;i<5;i++){
      const sign=i%2===0?1:-1;
      group(x+sign*(side*.45+i*4),y-14-i*6,.096,1,()=>{
        path('M0 0L-2 -56Q1 -69 3 -57Z',i<2?ink:'#fffdea')
      })
    }
    g.save();g.translate(m.x,m.y);g.scale(m.s,m.s);g.clip(edge);
    g.scale(1/m.s,1/m.s);g.translate(-m.x,-m.y);
    group(x,y,angle,1,()=>g.drawImage(drum,-side/2,-side/2,side,side));
    g.restore()
  }
  return (t,l)=>{
    const wide=g.canvas.wide;
    if(!wide&&l!==cachedLang){base.render(7,l);cachedLang=l}
    const dt=t-bowlHit;
    const hit=dt<0?0:Math.sin(40*dt)*Math.exp(-10*dt);
    const q=Math.min(1,t/bowlHold),charge=q*(1-smooth(t,bowlHold,bowlHold+.14));
    const shake=charge*Math.sin(24*t+25*t*t);
    group(0,hit*9,0,1,()=>{
      if(g.canvas.held && g.canvas.held.wide===wide){
        g.drawImage(g.canvas.held,0,wide?19:0,wide?804:402,wide?480:874);
        // Only clear the character. Keep the original rim and its ribbon in front.
        g.save();g.beginPath();g.arc(201,294,100,0,Math.PI*2);g.clip();
        g.drawImage(empty,54,147,294,294);g.restore();
      }else if(wide){
        oval(201,300,134.21875,133.21875,ink);
        g.drawImage(empty,54,147,294,294);
      }else g.drawImage(sheet,0,0,402,874);
      meal(charge,shake);
      falling(t,hit);
      if(charge>0){
        for(const sign of [-1,1]){
          group(201+73*sign,331+shake,0,1,()=>{
            g.scale(sign,1);marks(0,0,.62,charge*(.97+.17*Math.sin(31*t)),'#ff5637')
          })
        }
        sparkle(200+shake*2.2,327,12*charge,paper,null,.12*t)
      }
      if(dt>=0){
        const spread=out(dt,0,.37);
        opacity(1-smooth(dt,.25,.53),()=>{
          for(let i=0;i<12;i++){
            const a=.09+i*Math.PI/6;
            const r=38+spread*(i%2?64:91);
            sparkle(201+r*Math.cos(a),308+r*.83*Math.sin(a)+39*dt*dt,spread*(i%2?7:13),
              i%2?'#ff6233':'#fff9d6',ink,a+.8*dt)
          }
        })
      }
    });
    const finish=out(dt,.409,.58);
    if(finish>0)group(201,wide?294:312,0,finish,()=>{
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5;
        oval(217*Math.cos(a),283*Math.sin(a),179,255,'#ffda4c')
      }
      oval(0,0,231,300,'#ffda4c');
      sparkle(0,0,122,'#fff0ab',null)
    })
  }
}

function happyRoll({backing,subject,rim,medal}){
  const frame=badgeLayer(()=>{}),g=frame.getContext('2d');
  const heart=new Path2D('M0 23C-55-9-17-39 0-16C17-39 55-9 0 23Z');
  const ease=p=>p*p*(3-2*p);
  const step=(v,a,b)=>ease(Math.max(0,Math.min(1,(v-a)/(b-a))));
  return t=>{
    const u=t-.91;
    if(u<0||u>=2.18)return medal;
    g.clearRect(0,0,1024,1024);g.save();
    g.beginPath();g.arc(512,512,384,0,Math.PI*2);g.clip();
    g.drawImage(backing,0,0);
    g.beginPath();g.arc(512,512,350,0,Math.PI*2);g.clip();
    const turn=step(u,0,1.07),stop=step(u,1.03,1.62);
    const size=.52+.48*stop;
    const settle=Math.max(0,u-1.03);
    const rocking=Math.exp(-4.4*settle)*Math.cos(settle*12)*(1-step(u,1.76,2.12));
    const angle=(turn-1)*Math.PI*2+.67*rocking;
    const x=512+282*(turn-1)+132*rocking;
    const bounce=Math.abs(Math.sin(turn*2*Math.PI))*63;
    const y=512+(1-stop)*(54-bounce)-47*Math.sin(Math.PI*stop);
    g.save();g.globalAlpha=1-stop;g.fillStyle='#94261555';g.beginPath();
    g.ellipse(x,733,131*size,19*size,0,0,Math.PI*2);g.fill();g.restore();
    for(let i=0;i<9;i++){
      const z=(u-.18-i*.091)/.48;
      if(z<=0||z>=1)continue;
      g.fillStyle='#fff8c9';g.strokeStyle='#df7e37';g.lineWidth=4;
      g.beginPath();g.arc(254+34*i-32*z,676-52*z,27*Math.sin(z*Math.PI),0,Math.PI*2);
      g.fill();g.stroke()
    }
    g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);
    g.drawImage(subject,-512,-512);g.restore();
    for(let i=0;i<5;i++){
      const v=(u-.89-.13*i)/.72;
      if(v<=0||v>=1)continue;
      const sign=i%2?1:-1;
      g.save();g.translate(512+sign*(183+48*v+21*Math.sin(i)),475-170*v+21*Math.cos(i));
      g.rotate(sign*(.07+.35*v));const s=1.38*Math.sin(v*Math.PI);g.scale(s,s);
      g.fillStyle='#ff3863';g.strokeStyle='#fffae8';g.lineWidth=5;g.stroke(heart);g.fill(heart);g.restore()
    }
    g.restore();g.drawImage(rim,0,0);
    return frame
  }
}

const supportOrder=['30','31','32','33'];
const bowlPose=[661,619,630];
Object.assign(stories,{
  '30':sample('rare',{
    assets:['sessi-30.png','heart-kitchen.svg'],
    build:([art,field])=>illustration([art,painted(field)],...bowlPose),
    inscription:draw=>supportNote(draw,false),
    emphasis:['氪个 648 都不够','annual plan','サブスク'],
    lines:[
      ['衣食父母','首次付费开通 Pro','谢谢老板支持！\n你知道我每年得给苹果交 688 块\n开发者年费才能上架这个APP吗？','氪个 648 都不够（摔'],
      ['You Keep Me Fed','Made your first Pro purchase','Thanks, boss!\nI pay Apple US$99 a year to keep\nSessionLog on the App Store.','Guess who’s stuck on the annual plan.'],
      ['ごちそうさまです！','初めてProを購入する','応援ありがとうございます！\nAppleに払う開発者の年会費、\n12,800円なんです。','作る側もサブスクかーい！']
    ]
  }),
  '31':sample('epic',{
    assets:['sessi-31.png','supper.svg','drumstick.png'],
    build:([art,field])=>illustration([art,painted(field)],635,617,648),
    opensFrom:'30',intro:dinnerScene,delay:1.34,bloom:.41,motion:happyRoll,
    sound:{file:'bowl.wav',at:bowlHit,label:'落碗声',note:'鸡腿落碗时，听听瓷碗的回响。'},
    inscription,emphasis:['好耶','HECK YEAH','やったー'],
    lines:[
      ['今晚加鸡腿！','在「衣食父母」详情页长按饭碗直到蓄满','好耶！',''],
      ['Winner, Winner,\nChicken Dinner!','Held down the bowl on the “You Keep Me Fed”\ndetails screen until fully charged','HECK YEAH!',''],
      ['今夜は骨つきチキン！','「ごちそうさまです！」の詳細画面で、\nチャージが完了するまでお茶碗を長押しする','やったー！','']
    ]
  }),
  '32':sample('epic',{
    assets:['sessi-32.png','banquet.svg'],
    build:([art,field])=>illustration([art,painted(field)],620,630,647),
    emphasis:['尊贵的买断用户','royal “we.”','余は買い切り組'],inscription:draw=>inscription(draw,.27),
    lines:[
      ['金饭碗','永久买断 SessionLog','咱可是尊贵的买断用户',''],
      ['The Golden Bowl','Bought lifetime access to SessionLog Pro','We have Pro for life.','That’s the royal “we.”'],
      ['金のごはん茶碗','SessionLog Proの買い切り版を購入する','えっへん。余は買い切り組じゃ。','']
    ]
  }),
  '33':sample('legend',{
    assets:['sessi-33.png','penthouse.svg'],
    build:([art,field])=>illustration([art,painted(field)],621,647,672),
    inscription:draw=>supportNote(draw,true),
    sound:{file:'stamp.wav',at:sealTime+entrance('legend').delay,label:'盖章声',note:'盖完章，别忘了看小字。'},
    lines:[
      ['创始股东','首发 100 天内付费开通任一 Pro 方案','感谢您在 SessionLog\n还没什么人知道的时候，\n就选择支持了我们。','（本徽章不具备任何实际股权效力。）'],
      ['Founding Shareholder','Bought any Pro plan in\nSessionLog’s first 100 days','Thank you for backing SessionLog\nwhen hardly anyone had heard of us.','(This badge entitles you to\nexactly zero shares.)'],
      ['創業株主','リリースから100日以内に\nいずれかのProプランを購入する','まだほとんど誰も知らない頃に、\nSessionLogを見つけて応援してくださって、\nありがとうございます。','（本バッジは、株主としてのいかなる権利も\n付与するものではありません。）']
    ]
  })
});

const secretZoom=1.14;
function secretArrival(dt){
  const p=Math.min(1,dt/.46);
  return [294,0,1+(secretZoom-1)*(1-p)**3*(1-7*p)]
}
function sticker(g,d,fill,w=0,ink='#35211b'){
  const p=typeof d==='string'?new Path2D(d):d;
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke(p)}
}
function glint(g,x,y,size,color='#fffde8'){
  g.save();g.translate(x,y);g.scale(size/20,size/20);
  sticker(g,'M0 -26Q3 -3 20 0Q3 3 0 26Q-3 3 -20 0Q-3 -3 0 -26Z',color);
  g.restore()
}
function secretField(g,x,y,colors,shine){
  const sky=g.createRadialGradient(x,y,28,x,y,400);
  colors.forEach((c,i)=>sky.addColorStop(i/(colors.length-1),c));
  g.fillStyle=sky;g.fillRect(0,0,1024,1024);
  g.save();g.translate(x,y);
  for(let i=0;i<26;i++){
    g.rotate(Math.PI/13);
    const w=[15,35,8,23,10][i%5];
    sticker(g,'M0 '+(i%3*37)+'L-'+w+' 580H'+w+'Z',shine)
  }
  g.restore()
}
function awardZoom(t,end,smooth){
  return smooth(t,end-.42,end)
}
function stageMedal(g,at,fromY,fromSize,backing){
  const targetY=g.canvas.wide?385:294;
  g.translate(201,fromY+(targetY-fromY)*at);
  const s=(fromSize+(294*secretZoom-fromSize)*at)/1024;
  g.scale(s,s);
  g.translate(-512,-512)
  if(at>.26){
    const reveal=(at-.26)/.74;
    g.save();g.beginPath();g.arc(512,512,353*(1-(1-reveal)**3),0,Math.PI*2);g.clip();
    g.drawImage(backing,0,0);g.restore()
  }
}

function spectacles(g,x,y,angle,size,loose){
  const metal='#251f25';
  g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);
  if(loose){
    sticker(g,'M-199 -31L-150 -92Q-137 -107 -116 -92M199 -31L162 -92Q151 -105 130 -96',null,15,metal)
  }else{
    sticker(g,'M-200 -30L-287 -62M200 -30L284 -62',null,16,metal)
  }
  sticker(g,'M-30 -20Q-2 -44 30 -20',null,16,metal);
  for(const cx of [-111,111]){
    g.save();g.translate(cx,0);
    const lens='M-91 -42Q-89 -62 0 -62Q84 -62 89 -45Q94 -26 80 23Q77 59 2 59Q-78 59 -83 27Q-95 -13 -91 -42Z';
    const glass=g.createLinearGradient(0,-70,5,74);
    glass.addColorStop(0,loose?'#90edff':'#6ad8ed30');
    glass.addColorStop(1,loose?'#efffff':'#fffdee0c');
    sticker(g,lens,glass,loose?14:7,metal);
    sticker(g,'M-99 -23Q-93 -65 -77 -64Q0 -72 76 -62Q91 -61 95 -27Q90 -47 71 -46Q-5 -57 -76 -45Q-88 -46 -99 -23Z',metal,6,metal);
    sticker(g,'M-61 16L-24 -38M-41 25L-17 -10',null,loose?14:9,'#ffffffbf');
    g.restore()
  }
  g.restore()
}
function policySheet(g,x,y,turn,z){
  g.save();g.translate(x,y);g.rotate(turn);g.scale(z,z);
  sticker(g,'M-42 -64H21L54 -33V50Q54 64 40 64H-42Q-54 64 -54 50V-50Q-54 -64 -42 -64Z','#fffefa',9);
  sticker(g,'M21 -60V-40Q21 -32 29 -32H52','#bde9f7',6);
  sticker(g,'M0 -36Q9 -27 23 -27V-11Q24 3 0 16Q-22 2 -22 -11V-27Q-9 -27 0 -36Z','#befff4',7,'#008989');
  sticker(g,'M-25 31H25M-25 44H11',null,6,'#747683');
  g.restore()
}
function makerField(){
  return badgeLayer(g=>{
    secretField(g,544,425,['#daffff','#7fe7ff','#8475ed','#5736b0'],'#ffffff38');
    sticker(g,'M161 403L257 439L134 436M168 378L226 412L161 399M169 666L317 599L157 695M165 718L312 623L195 720','#d8f9ff');
    sticker(g,'M649 465Q749 418 795 512M699 437Q785 421 821 514',null,7,'#d0fcff');
    for(const [x,y,r] of [[476,220,11],[812,577,10],[243,325,17],[441,768,18],[592,798,11],[283,723,9],[695,251,11]])glint(g,x,y,r);
    sticker(g,'M320 747Q384 711 617 709Q693 719 686 743Q659 780 453 778Q341 771 320 747','#3a2e834f');
  },true)
}
function startledMaker(g,art,x,y,turn){
  g.save();g.translate(x,y);g.rotate(turn);g.scale(.420,.420);
  g.drawImage(art,-623,-621);g.restore()
}
function alarmLines(g,z){
  if(z<=0)return;
  g.save();g.translate(490,304);g.scale(z,z);
  sticker(g,'M-1 -18L-10 -72Q-10 -88 5 -87H16Q26 -87 22 -68L8 -17Z M29 -13L48 -61Q52 -68 62 -61L73 -53Q77 -48 70 -43L37 -8Z','#ffdd3f',8);
  g.restore()
}
function makerPose(g,art,{x=423,y=534,turn=-.50,paperX=727,paperY=584,paperTurn=.29,
    glassX=678,glassY=370,angle=.19,glassSize=.55,warning=1,star=1}={}){
  policySheet(g,paperX,paperY,paperTurn,1.06);
  startledMaker(g,art,x,y,turn);
  alarmLines(g,warning);
  spectacles(g,glassX,glassY,angle,glassSize,true);
  if(star>0)glint(g,glassX+glassSize*175,glassY-33+angle*91,22*star)
}
function makerBadge([art]){
  return {backing:makerField(),subject:badgeLayer(g=>makerPose(g,art))}
}
function makerScene({g,opacity,oval,group,sparkle,smooth,pop,out,ink,paper,backing},[startled,reading]){
  return t=>{
    const frame=awardZoom(t,1.79,smooth),shock=t>=.43;
    group(0,0,0,1,()=>{
      stageMedal(g,frame,420,552,backing);
      opacity(1-frame,()=>oval(520,783,shock?177:148,19,'#b56a2259'));
      if(!shock){
        const nod=9*Math.sin(t*9),tilt=.034*Math.sin(t*10);
        group(572,518+nod,tilt,.438,()=>{
          g.drawImage(reading,-620,-622);
          spectacles(g,0,-146,0,1,false)
        });
        glint(g,651,427+nod,10+7*Math.sin(t*8))
      }else{
        const jump=out(t,.43,.73),land=smooth(t,.62,.88),settle=smooth(t,.82,1.17);
        const drop=smooth(t,.43,1.18),drift=smooth(t,.83,1.30);
        const freeze=1-smooth(t,.43,.53);
        const a=1-smooth(t,.50,.79);
        if(a>0)opacity(a,()=>group(564,459,0,pop(t,.43,.64),()=>{
          for(let i=0;i<16;i++){
            g.rotate(Math.PI/8);
            sticker(g,'M-6 143L0 '+(i%2?338:415)+'L6 143',i%3?'#fffcda':'#ff813a')
          }
        }));
        makerPose(g,startled,{
          x:572-179*jump+30*settle,
          y:514-96*jump+135*land-19*settle,turn:-.1-.50*jump+.10*settle,
          paperX:571+179*drop-23*settle,paperY:581+3*drop-111*Math.sin(drop*Math.PI),
          paperTurn:.29*drop-.67*Math.sin(drop*Math.PI),
          glassX:572+106*drift,glassY:448-78*drift-6*freeze,
          angle:.19*drift-.03*freeze,glassSize:.438+.112*drift,
          warning:pop(t,.53,.8),star:1+1.1*Math.sin(Math.PI*smooth(t,.73,1.18))
        })
      }
    });
    const a=1-frame;
    if(a>0)for(const [x,y,r] of [[76,262,13],[328,313,8],[298,569,14],[91,529,7]]){
      sparkle(x,y+3*Math.sin(x+t*6),r*a,paper,ink,.2*Math.sin(t*5+x))
    }
  }
}

const testFortune=10_000_000_000;
const beforeCharge=testFortune+118;
const afterCharge=beforeCharge-50;
function sprintCoin(g,x,y,r,angle,face=1){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(r/48,r/48);
  const circle=(cx,cy,w,h,c,line=0,border)=>{
    const p=new Path2D();p.ellipse(cx,cy,w,h,0,0,Math.PI*2);sticker(g,p,c,line,border)
  };
  circle(0,0,6+42*face,48,'#ec8e21',6);
  g.translate(-5*(1-face),-3);g.scale(.08+.92*face,1);
  circle(0,0,46,46,'#ffed80',5,'#8f4e12');
  circle(0,0,35,35,'#ffc036',4,'#df7810');
  sticker(g,'M4 -26L-21 5H-5L-10 26L21 -7H4L12 -26Z','#d26c12',2,'#d26c12');
  sticker(g,'M-31 -25Q-21 -37 -5 -40',null,6,'#fffacd');
  g.restore()
}
function tomField(){
  return badgeLayer(g=>{
    secretField(g,473,431,['#dcffc4','#60e9ad','#11ad8e','#02645a'],'#fffac135');
    for(const [x,y,r,angle] of [[245,363,44,-.65],[713,326,56,.48],[776,373,32,-.38],[838,560,32,.43],[540,783,49,.36],[461,772,31,-.47]]){
      sprintCoin(g,x,y,r,angle)
    }
    for(const [x,y,r] of [[616,226,17],[290,302,10],[660,748,22],[389,740,15],[192,516,15],[800,443,10],[676,258,8],[524,193,12]])glint(g,x,y,r);
  },true)
}
function drawAmount(g,value){
  const label='¥'+value.toLocaleString('en-US');
  g.save();g.textBaseline='middle';g.textAlign='center';
  g.font='900 50px "Avenir Next","Helvetica Neue",sans-serif';
  g.fillStyle='#28211a';g.strokeStyle='#28211a';g.lineWidth=.85;
  let x=512;
  const advance=c=>c===','?16:34.5;
  for(const c of label)x-=advance(c)/2;
  for(const c of label){
    const w=advance(c);
    g.fillText(c,x+w/2,623);g.strokeText(c,x+w/2,623);
    x+=w
  }
  g.restore()
}
const sportHands=new Path2D(
  'M111 1115Q116 1009 229 1004Q312 998 343 1063Q372 1124 307 1137L312 1222H105Z'+
  'M898 1114Q891 1052 965 1011Q1080 980 1126 1100L1124 1221H938L939 1133Q911 1133 898 1114Z'
);
function sportStudent(g,sessi,peek,front){
  g.save();g.translate(233,198);g.scale(397/1254,397/1254);
  if(front)g.clip(sportHands);
  else{
    g.beginPath();g.rect(0,-30,1254,1160);g.clip();
    g.translate(0,458*(1-peek))
  }
  g.drawImage(sessi,0,0);
  g.restore()
}
function studentCard(g,sessi,value,peek=1){
  const cocoa='#342017';
  const box=(x,y,w,h,r,c,line=0,border=cocoa)=>{
    const p=new Path2D();p.roundRect(x,y,w,h,r);sticker(g,p,c,line,border)
  };
  const portrait=new Path2D();portrait.arc(434,406,178,0,Math.PI*2);
  sticker(g,portrait,'#ffec78',15);
  const inner=new Path2D();inner.arc(434,406,154,0,Math.PI*2);
  sticker(g,inner,'#ff8656',9);
  box(244,405,536,296,51,'#fe9727',16);
  box(244,392,536,291,52,'#ffda4b',14);
  sticker(g,'M641 412H722Q746 412 754 436',null,10,'#fff6b9');
  g.save();g.translate(684,486);g.rotate(-.035);
  g.textBaseline='middle';g.textAlign='center';g.fillStyle=cocoa;
  g.font='1000 66px "Avenir Next",sans-serif';g.fillText('Tom',0,0,152);g.restore();
  sportStudent(g,sessi,peek,false);
  box(265,550,494,111,30,'#fffdf4',10);
  sportStudent(g,sessi,peek,true);
  drawAmount(g,value)
}
function tomSubject(sessi,value){return badgeLayer(g=>studentCard(g,sessi,value))}
function tomBadge([sessi]){return {backing:tomField(),subject:tomSubject(sessi,testFortune)}}
function tomBalance({assets:[sessi],backing,rim,medal}){
  const at=value=>assemble(backing,tomSubject(sessi,value),rim);
  const before=at(beforeCharge),after=at(afterCharge);
  return (t,still)=>still?medal:t<5?before:after
}
function tomScene({g,group,opacity,oval,sparkle,smooth,out,pop,paper,ink,backing},[sessi]){
  const coins=[
    [33,200,16,-.38],[333,171,23,.4],[73,100,24,.5],[290,84,14,.5],
    [380,232,16,.41],[26,261,19,-.4],[362,301,25,-.45],[47,88,16,.33]
  ];
  const stars=[[282,268,10],[73,280,12],[322,563,15],[112,576,9]];
  return t=>{
    const frame=awardZoom(t,1.71,smooth),a=1-frame;
    const lift=pop(t,0,.46),peek=smooth(t,.05,.49);
    const u=smooth(t,.22,1.19);
    const sum=u>=1?beforeCharge:Math.floor(Math.pow(beforeCharge+1,u)-1);
    opacity(a,()=>oval(201,566,126*lift,11,'#b462215e'));
    for(const [i,[x,h,r,angle]] of coins.entries()){
      const p=(t-.17-.083*i)/.73;
      if(p<0||p>=1)continue;
      const y=427-4*p*(1-p)*h+186*p*p;
      const spread=out(p,0,.73);
      opacity((1-smooth(p,.66,1))*a,()=>sprintCoin(g,201+(x-201)*spread,y,r*spread,angle+p*5,.17+.83*Math.abs(Math.cos(i+p*7.5))))
    }
    group(0,0,0,1,()=>{
      stageMedal(g,frame,424,633,backing);
      group(512,512+183*(1-lift),-.07*(1-smooth(t,.56,1.25))-.14*(1-lift),.59+.41*lift,()=>{
        g.translate(-512,-512);
        studentCard(g,sessi,sum,peek)
      })
    });
    for(const [i,[x,y,r]] of stars.entries()){
      sparkle(x,y+5*Math.sin(i+t*9),r*a*(.71+.29*Math.cos(i+t*13)),paper,ink,-.12)
    }
  }
}

const secretOrder=['28','29'];
Object.assign(stories,{
  '28':sample('legend',{
    assets:['sessi-28.png','reading-28.png'],
    build:makerBadge,delay:.88,bloom:.34,intro:makerScene,arrival:secretArrival,
    sound:{file:'glasses.wav',at:.43,label:'眼镜声',note:'翻过最后一页，留意眼镜停在哪儿。'},
    emphasis:['“隐私”','“privacy”','「プライバシー」'],inscription,
    lines:[
      ['我超！盒！','滑到隐私政策末尾，看到开发者的真名','你管这叫“隐私”政策？？？',''],
      ['Did I Just Dox Myself?!','Scrolled to the end of the Privacy Policy\nand saw the developer’s real name','You call this a “privacy” policy?!',''],
      ['げっ、身バレ！','プライバシーポリシーの末尾まで\nスクロールして開発者の本名を見る','これのどこが「プライバシー」\nポリシーだよ！？','']
    ]
  }),
  '29':sample('legend',{
    assets:['tom-29.png','../sessi/portraits/02-sport.png'],
    build:tomBadge,delay:.8,bloom:.19,intro:tomScene,arrival:secretArrival,
    motion:tomBalance,sound:{file:'counter.wav',at:.22,label:'数钱声',note:'看完小票，多等一会儿。'},
    shinePoints:[[-97,-88,1.38],[101,-74,1.94],[-110,46,3.45],[110,46,3.57]],
    inscription:draw=>inscription(draw,.06),
    lines:[
      ['你知道吗，\n这是我测试时用的学生名','新建一位名叫 Tom 的学生','为了测试扣费功能，\n我给 Tom 充了 100 亿。','结果测试记课时我看不出来扣没扣钱了。'],
      ['Hey, That’s My Test\nStudent’s Name!','Added a new student named Tom','I gave Tom a balance of ¥10 billion\nto test lesson charges.','“…Did that number just go down?”'],
      ['あっ、テスト用の生徒と\n同じ名前だ','「Tom」という名前の生徒を新規登録する','Tomの残高を100億円にして、\nレッスン料がちゃんと引かれるかテスト。','「……これ、減った？」']
    ]
  })
});

const badgeLanguages = ['zh-Hans', 'en', 'ja'];
const occasionStories = {'24': {'1005': worldTeachersDay}};
function projection(surface, sources) {
  const load = key => new Promise((resolve, reject) => {
    const address = sources[key] || key;
    if (!address.startsWith('data:image/')) return reject(Error('Missing packaged image'));
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(Error('Cannot read packaged image'));
    image.src = address;
  });
  let frame, elapsed, lang, running;
  surface.nativeControls = true;
  function resize(wide, x = 0, y = 0) {
    if (surface.wide === wide && surface.bleedX === x && surface.bleedY === y) return;
    surface.wide = wide;
    surface.bleedX = x;
    surface.bleedY = y;
    surface.width = 2 * ((wide ? 804 : 402) + 2*x);
    surface.height = 2 * ((wide ? 480 : 874) + 2*y);
    if (frame) frame.render(elapsed, lang);
  }
  function draw(seconds) {
    elapsed = seconds;
    frame.render(elapsed, lang);
  }
  async function ready(id, locale, occasion, wide, offset, x, y) {
    const story = occasionStories[id]?.[occasion] || stories[id];
    lang = badgeLanguages.indexOf(locale);
    if (lang < 0) lang = badgeLanguages.indexOf('en');
    resize(wide, x, y);
    const [art, base] = await Promise.all([prepareBadge(story),
      story.opensFrom ? prepareBadge(stories[story.opensFrom]) : null]);
    frame = animation(surface, art, story, base);
    draw(offset);
    return true;
  }
  function play(when, offset, duration) {
    const zero = performance.now() + (when - Date.now()) - offset * 1000;
    return new Promise((resolve, reject) => {
      function step() {
        try {
          const t = Math.min(duration, Math.max(offset, (performance.now() - zero) / 1000));
          draw(t);
          if (t < duration) running = requestAnimationFrame(step);
          else resolve(true);
        } catch (error) { reject(error); }
      }
      running = requestAnimationFrame(step);
    });
  }
  function end() { cancelAnimationFrame(running); }
  return {load, ready, play, resize, draw, end};
}

const player=projection(surfaceNode,assetTable);function loadArt(key){return player.load(key)}return player;
};
