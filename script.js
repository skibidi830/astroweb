'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width:760px)');
const header = $('header');
const menu = $('#menu');
$('footer .bar').prepend($('.logo').cloneNode(true),$('nav').cloneNode(true));
menu.onclick = () => menu.setAttribute('aria-expanded',header.classList.toggle('open'));
document.addEventListener('click',e => {
  if (!menu.contains(e.target)) {
    header.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  }
});
document.addEventListener('keydown',e => {
  if(e.key==='Escape' && header.classList.contains('open')) menu.click();
});

const plans = ['', 'Эконом · 4 000 ₽', 'Стандарт · 8 000 ₽', 'Бизнес · 16 000 ₽'];
const works = [
  ['cleaning','ЧистоДом','Клининг',2],
  ['avto','АвтоПрофи','Автосервис',2],
  ['potolki','ЛюменПотолок','Натяжные потолки',2],
  ['yogurt','BERRYLAB','Крафтовые йогурты · 3D',3],
  ['flora','LUMIÈRE FLORA','Цветочный бутик · 3D',3],
  ['econom','РемБыт','Ремонт бытовой техники',1]
];
const modal = $('#preview');
const frame = $('iframe');
const devices = $$('.toolbar div button');
function setDevice(phone){
  devices.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(phone)));
  const width = $('.display').clientWidth;
  const scale = phone ? Math.min(width/390,1) : 1;
  frame.style.cssText = phone ? 'width:390px;height:'+100/scale+'%;zoom:'+scale : '';
}
devices.forEach((b,i)=>b.onclick=()=>setDevice(Boolean(i)));
window.addEventListener('resize',()=>{if(modal.open) setDevice(devices[1].ariaPressed==='true')});
modal.onclose=()=>{if(!modal.open) frame.removeAttribute('src')};
works.forEach(([dir,title,category,plan])=>{
  const card=document.createElement('article');
  const src='./'+dir+'/index.html';
  card.dataset.plan=plan;
  const previewLabel=dir==='econom'?'Потыкать вживую':'Посмотреть вживую';
  card.innerHTML='<div class="cover"></div><small>'+plans[plan]+'</small><p>'+category+'</p><h3>'+title+'</h3><button class="btn">'+previewLabel+' <svg><use href="#arrow"/></svg></button><a href="'+src+'" target="_blank" rel="noopener">На весь экран ↗</a>';
  const cover=card.querySelector('.cover');
  cover.style.backgroundImage='url(previews/'+dir+'.png)';
  card.querySelector('button').onclick=()=>{
    $('.toolbar strong').textContent=title;
    frame.src=src;
    modal.showModal();
    setDevice(false);
  };
  if(!still) card.onpointermove=e=>{
    if(e.pointerType!=='mouse') return;
    const r=card.getBoundingClientRect();
    card.style.transform='perspective(950px) rotateY('+((e.clientX-r.left)/r.width-.5)*10+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*10+'deg)';
  };
  card.onpointerleave=()=>card.style.transform='';
  $('#projects').append(card);
});
const filters=$$('.filters button');
filters.forEach((b,i)=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('#projects article').forEach(card=>card.hidden=!!i && Number(card.dataset.plan)!==i);
});
function requestSite(text){
  const brief=$('#brief');
  if(!brief.value || brief.value===brief.dataset.suggestion) brief.value=text;
  brief.dataset.suggestion=text;
}
$('.toolbar a').onclick=()=>{
  requestSite('Хочу сайт, похожий на «'+$('.toolbar strong').textContent+'».');
  modal.close();
};
$$('.plans a').forEach(a=>a.onclick=()=>requestSite('Интересует тариф «'+a.parentElement.querySelector('h3').textContent+'».'));
$$('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
$$('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) d.close();
  };
});
$$('details').forEach(d=>d.name='faq');
const draft=$('#draft textarea');
$('form').onsubmit=e=>{
  e.preventDefault();
  draft.value='Здравствуйте! Меня зовут '+$('#person').value.trim()+'.\n'+$('#brief').value.trim()+'\n\nДаю согласие на обработку данных для ответа на заявку.';
  $('#copy').textContent='Скопировать';
  $('#draft').showModal();
};
$('#copy').onclick=async()=>{
  draft.select();
  try{
    await navigator.clipboard.writeText(draft.value);
    $('#copy').textContent='Скопировано';
  }catch{
    $('#copy').textContent=document.execCommand('copy')?'Скопировано':'Выделено для копирования';
  }
};

// Несколько слоёв неба движутся с разной скоростью.
const tau=Math.PI*2;
let seed=345249;
function random(){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return seed/4294967296;
}
const gaussian=()=>Math.sqrt(-2*Math.log(1-random()))*Math.cos(tau*random());
function glow(ctx,x,y,r,color,strength){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,'rgba('+color+','+strength+')');
  gradient.addColorStop(.24,'rgba('+color+','+strength*.38+')');
  gradient.addColorStop(1,'rgba('+color+',0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(x-r,y-r,2*r,2*r);
}
const skies=$$('#sky,.strip').map(canvas=>{
  const ctx=canvas.getContext('2d');
  const deep=canvas.id==='sky';
  let w,h,stars;
  function size(){
    w=canvas.clientWidth;h=canvas.clientHeight;
    const dpr=Math.min(devicePixelRatio,2);
    canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
    stars=Array.from({length:Math.round(w*h/(deep?680:1250))},()=>[random()*w,random()*h,random()**5,random()*tau]);
  }
  size();
  new ResizeObserver(size).observe(canvas);
  return t=>{
    ctx.clearRect(0,0,w,h);
    for(const [x,base,k,phase] of stars){
      const y=deep?((base-scrollY*(.04+k*.18))%h+h)%h:base;
      const r=.52+k*1.35;
      ctx.globalAlpha=(.28+.57*k+.17*Math.sin(t*1.6+phase))*(deep&&x<w*.45?.66:1);
      ctx.fillStyle=phase<2?'#aabaff':phase<3?'#ffe4b2':'#fff';
      ctx.fillRect(x,y,r,r);
      if(deep && k>.953){
        glow(ctx,x,y,r*5,phase<3?'132,163,255':'255,225,182',.44);
        if(k>.989){
          ctx.fillRect(x-5,y,11,.65);ctx.fillRect(x,y-5,.65,11);
        }
      }
    }
    ctx.globalAlpha=1;
    if(deep){
      // Далёкие звёздные скопления и пульсары за секциями портфолио.
      if(scrollY>h*.55){
        ctx.save();
        ctx.globalCompositeOperation='lighter';
        const fade=Math.min(1,(scrollY/h-.55)*2);
        for(let i=0;i<42;i++){
          const x=w*((i*.618+.07)%1);
          const y=((i*.397*h-scrollY*(.12+i%4*.036))%h+h)%h;
          ctx.save();ctx.translate(x,y);
          const pulse=i%9===0;
          const size=pulse ? 18+7*Math.sin(t*2+i) : 5+i%8;
          ctx.globalAlpha=fade*(pulse?.82:.5);
          ctx.rotate(i*2.39);
          if(!pulse)ctx.scale(1,.32+i%3*.15);
          glow(ctx,0,0,size*1.9,i%2?'254,214,145':'146,173,255',.45);
          glow(ctx,0,0,size*.58,'255,244,216',.95);
          if(pulse){
            ctx.fillStyle='#ffedcdad';
            ctx.fillRect(-size,0,size*2,.7);ctx.fillRect(0,-size,.7,size*2);
          }
          ctx.restore();
        }
        ctx.restore();
      }
      for(let i=0;i<3;i++){
        const f=(t*.075+[.19,.47,.86][i])%1;
        const x=(1.12-f*1.55)*w, y=(.04+f*.42+i*.24)*h;
        ctx.save();ctx.translate(x,y);ctx.rotate(-.39);
        const tail=ctx.createLinearGradient(0,0,145,0);
        tail.addColorStop(0,'#fff5dcca');tail.addColorStop(1,'#b3c5ff00');
        ctx.fillStyle=tail;ctx.fillRect(0,0,145,1);
        glow(ctx,0,0,12,'255,226,179',.65);
        ctx.fillStyle='white';ctx.fillRect(0,0,2,2);ctx.restore();
      }
    }
  };
});
let last=-100;
function skyLoop(ms){
  if(ms-last>60){
    skies.forEach(draw=>draw(still?0:ms*.001));
    last=ms;
  }
  requestAnimationFrame(skyLoop);
}
skyLoop(0);

// Карта светящейся пыли. Ветви состоят из тонких прядей и скоплений.
function makeGalaxy(){
  const map=document.createElement('canvas');
  const n=map.width=map.height=narrow.matches?1400:2300;
  const c=map.getContext('2d');
  c.translate(n/2,n/2);c.scale(n/2000,n/2000);
  c.globalCompositeOperation='lighter';
  glow(c,0,0,960,'68,76,184',.32);
  glow(c,0,0,520,'255,151,72',.43);
  const points=[],colors=[];
  const palette=['255,157,63','255,206,149','225,187,209','173,162,255','115,149,255','113,131,246'];
  for(let strand=0;strand<360;strand++){
    const shift=gaussian()*.24+(strand%4)*tau/4 + (strand%7===0?.52:0);
    const spread=.009+random()**3*.34;
    const start=random()**2*.84;
    const length=.08+random()*.72;
    const bend=gaussian()*.32;
    for(let i=0;i<1400;i++){
      const u=start+random()*length;
      if(u>.99)continue;
      const a=shift+6.2*Math.log(1+u*3)+bend*u+gaussian()*spread+.035*Math.sin(u*19+shift);
      const r=u*910+gaussian()*(4+u*9);
      const x=Math.cos(a)*r,y=Math.sin(a)*r;
      const light=Math.min(1,(1-u)*2.5) * (.72+.27*Math.sin(16*u+shift*2));
      const color=palette[Math.min(5,Math.max(0,Math.floor(u*7+gaussian()*.8)))];
      if(i%18===0)glow(c,x,y,9+random()*32,color,.012*light);
      c.fillStyle='rgba('+color+','+(.07+random()*.37)*light+')';
      const size=.55+random()**4*2.7;
      c.fillRect(x,y,size,size);
      if(i%15===0){
        points.push(x/100,y/100,gaussian()*(.13+.48*u));
        colors.push(...color.split(',').map(v=>v/255*light));
      }
    }
  }
  for(let i=0;i<41000;i++){
    const a=random()*tau,r=random()**.55*985;
    const x=r*Math.cos(a),y=r*Math.sin(a);
    const s=random()**7*3+.4;
    c.fillStyle='rgba(219,224,255,'+random()*(1-r/1000)+')';
    c.fillRect(x,y,s,s);
    if(i%40===0)glow(c,x,y,s*5,'175,182,255',.5);
  }
  glow(c,0,0,345,'255,175,79',.8);
  glow(c,0,0,184,'255,219,152',1);
  glow(c,0,0,115,'255,248,203',1);
  return {map,points,colors};
}
const space=$('#space');
const galaxy=makeGalaxy();
const fallback=document.createElement('canvas');
space.append(fallback);
let zoom=1,spin=0,tilt=.48,angle=-.48;
let render3D,resize3D,diameter;
function layout(){
  diameter=narrow.matches?Math.min(innerWidth*1.52,space.clientHeight*.92):Math.min(innerWidth*.78,space.clientHeight*1.55);
  const x=narrow.matches?'50%':'75%';
  const y=narrow.matches?'69%':'50%';
  for(const canvas of space.children){
    canvas.style.cssText='width:'+diameter+'px;height:'+diameter+'px;left:'+x+';top:'+y;
  }
  fallback.width=fallback.height=Math.min(1750,diameter*devicePixelRatio);
  resize3D?.();
}
layout();
window.addEventListener('resize',layout);
function paint(){
  const c=fallback.getContext('2d'),n=fallback.width;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,n,n);
  c.translate(n/2,n/2);c.scale(zoom,zoom);c.rotate(angle);
  c.save();c.scale(1,tilt);c.rotate(spin);
  c.drawImage(galaxy.map,-n/2,-n/2,n,n);c.restore();
  c.globalCompositeOperation='lighter';
  glow(c,0,0,n*.14,'255,169,66',.55);
  glow(c,0,0,n*.054,'255,229,169',.96);
  c.globalCompositeOperation='source-over';
}
let drag;
space.onpointerdown=e=>{
  if(render3D)return;
  drag=[e.clientX,e.clientY];space.setPointerCapture(e.pointerId);
};
space.onpointermove=e=>{
  if(!drag||render3D)return;
  angle+=(e.clientX-drag[0])*.005;
  tilt=Math.min(1,Math.max(.1,tilt+(e.clientY-drag[1])*.004));
  drag=[e.clientX,e.clientY];
};
space.onlostpointercapture=()=>drag=null;
$('#plus').onclick=()=>zoom=Math.min(1.7,zoom*1.15);
$('#minus').onclick=()=>zoom=Math.max(.65,zoom/1.15);
$('#reset').onclick=()=>{zoom=1;angle=-.48;tilt=.48;spin=0};
let previous=0;
function animate(ms){
  requestAnimationFrame(animate);
  if(scrollY>space.clientHeight || document.hidden || ms-previous<(render3D?23:48))return;
  if(!still)spin+=Math.min(80,ms-previous)*.000019;
  previous=ms;
  if(render3D)render3D();
  else paint();
}
paint();requestAnimationFrame(animate);

async function startScene(){
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if(!context)return;
  const [T,{OrbitControls}]=await Promise.all([import('three'),import('three/addons/controls/OrbitControls.js')]);
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(35,1,.1,100);
  camera.position.z=32;
  const controls=new OrbitControls(camera,space);
  controls.enablePan=false;
  controls.enableZoom=false;
  controls.enableDamping=true;
  controls.rotateSpeed=.55;
  space.style.touchAction='pan-y';
  const disk=new T.Group();
  disk.rotation.order='ZXY';
  disk.rotation.z=.48;
  disk.rotation.x=-1.07;
  scene.add(disk);
  const spiral=new T.Group();
  disk.add(spiral);
  const dust=new T.CanvasTexture(galaxy.map);
  dust.colorSpace=T.SRGBColorSpace;
  const blend={transparent:true,blending:T.AdditiveBlending,depthWrite:false};
  spiral.add(new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshBasicMaterial({...blend,map:dust,side:T.DoubleSide})));
  const sprite=document.createElement('canvas');
  sprite.width=sprite.height=96;
  const ctx=sprite.getContext('2d');
  glow(ctx,48,48,48,'255,255,255',.5);
  glow(ctx,48,48,16,'255,255,255',1);
  ctx.fillStyle='white';ctx.beginPath();ctx.arc(48,48,5,0,tau);ctx.fill();
  const star=new T.CanvasTexture(sprite);
  function cloud(pos,col,size,opacity){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
    spiral.add(new T.Points(geometry,new T.PointsMaterial({...blend,vertexColors:true,map:star,size,opacity})));
  }
  for(let i=1;i<galaxy.points.length;i+=3) galaxy.points[i]*=-1;
  cloud(galaxy.points,galaxy.colors,.13,.54);
  const bright=[],tints=[];
  for(let i=0;i<galaxy.points.length;i+=57){
    bright.push(...galaxy.points.slice(i,i+3));
    tints.push(1,.89,.73);
  }
  cloud(bright,tints,.41,.76);
  const halo=new T.Sprite(new T.SpriteMaterial({...blend,map:star,color:0xffcb82}));
  halo.scale.setScalar(6.6);scene.add(halo);
  resize3D=()=>{const size=Math.min(2000,diameter*devicePixelRatio);renderer.setSize(size,size,false)};
  space.append(canvas);
  layout();
  $('#reset').onclick=()=>{controls.reset();zoom=1;spin=0};
  render3D=()=>{
    controls.update();
    camera.zoom+=(zoom-camera.zoom)*.1;
    camera.updateProjectionMatrix();
    spiral.rotation.z=-spin;
    renderer.render(scene,camera);
  };
  render3D();
  fallback.hidden=true;
  canvas.addEventListener('webglcontextlost',()=>{fallback.hidden=false;render3D=null});
}
startScene().catch(()=>{fallback.hidden=false});


// Рельеф камня с кратерами и боковым освещением.
function rockSurface(cool){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=220;
  const ctx=canvas.getContext('2d');
  const pixels=ctx.createImageData(220,220);
  const pits=Array.from({length:60},()=>[random()*2-1,random()*2-1,.025+random()**3*.17]);
  function height(x,y){
    const a=Math.atan2(y,x);
    const radius=.83+.06*Math.sin(5*a+cool)+.04*Math.sin(9*a)+.02*Math.cos(17*a);
    const z=radius*radius-x*x-y*y;
    if(z<=0)return -1;
    let h=Math.sqrt(z);
    for(let f=8;f<240;f*=2.13) h+=.52/f*Math.sin(x*f+Math.cos(y*f))*Math.cos(y*f*.9);
    for(const [u,v,r] of pits){
      const d=((x-u)**2+(y-v)**2)/(r*r);
      if(d<1.3) h+=r*(.14*Math.exp(-32*(d-.85)**2)-.48*Math.max(0,1-d));
    }
    return h;
  }
  const map=new Float32Array(220*220);
  for(let i=0;i<map.length;i++)map[i]=height((i%220-110)/108,(Math.floor(i/220)-110)/87);
  for(let i=0;i<map.length;i++){
    if(map[i]<0)continue;
    const dx=(map[i+1]-map[i-1])*54,dy=(map[i+220]-map[i-220])*44;
    const light=Math.max(0,(dx*(cool?1:-1)*.66+dy*.72+.14)/Math.hypot(dx,dy,1));
    const v=(.58+random()*.48)*light*218;
    pixels.data.set([22+v*(cool?.81:1),25+v*.9,39+v*(cool?1.12:.72),255],4*i);
  }
  ctx.putImageData(pixels,0,0);
  return canvas;
}

const bodies=[];
function impact(x,y,tint){
  const flash=document.createElement('canvas');
  flash.width=flash.height=320;
  flash.style.cssText='position:absolute;width:160px;height:160px;pointer-events:none;transform:translate(-50%,-50%);left:'+x+'px;top:'+y+'px;mix-blend-mode:screen';
  space.parentElement.append(flash);
  const c=flash.getContext('2d');
  c.setTransform(2,0,0,2,160,160);
  c.globalCompositeOperation='lighter';
  const sparks=Array.from({length:21},(_,i)=>{
    const a=random()*tau,r=18+random()*54;
    return [Math.cos(a)*r,Math.sin(a)*r,[tint,'#ffb354','#fff4d8'][i%3]];
  });
  const start=performance.now();
  function draw(now){
    const t=Math.max(0,(now-start)/(still?180:510));
    if(t>=1){flash.remove();return}
    c.clearRect(-80,-80,160,160);
    c.globalAlpha=1;
    glow(c,0,0,still?16:37,'255,171,66',.85*(1-t)**4);
    glow(c,0,0,15,'255,251,226',(1-t)**5);
    if(!still){
      c.globalAlpha=(1-t)**4;
      c.strokeStyle=tint;c.lineWidth=1.3;
      c.beginPath();c.arc(0,0,4+35*Math.sqrt(t),0,tau);c.stroke();
      const f=1-(1-t)**3;
      c.globalAlpha=(1-t)**1.55;
      c.lineCap='round';
      for(const [dx,dy,color] of sparks){
        const back=Math.max(0,f-.17*(1-t));
        c.strokeStyle=color;c.lineWidth=1.8-t;
        c.beginPath();c.moveTo(dx*back,dy*back);c.lineTo(dx*f,dy*f);c.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw(start);
}

// Проверяем весь путь за кадр, включая быстрый бросок или перетаскивание.
function checkContact(body,x,y,reset){
  let hit,first=1;
  for(const other of bodies){
    if(other===body || other.x===undefined)continue;
    const radius=body.radius+other.radius;
    const ax=body.x-other.x,ay=body.y-other.y;
    if(reset || Math.hypot(ax,ay)>radius+3){
      body.contacts.delete(other);
      other.contacts.delete(body);
    }
    if(reset)continue;
    const dx=x-body.x,dy=y-body.y;
    const length=dx*dx+dy*dy;
    const dot=ax*dx+ay*dy;
    if(!length || dot>=0)continue;
    const disc=dot*dot-length*(ax*ax+ay*ay-radius*radius);
    if(disc<0)continue;
    const t=Math.max(0,(-dot-Math.sqrt(disc))/length);
    if(t<=first){
      first=t;
      hit=other;
    }
  }
  if(hit){
    const dx=body.x+(x-body.x)*first-hit.x;
    const dy=body.y+(y-body.y)*first-hit.y;
    const d=Math.hypot(dx,dy)||1;
    const nx=dx/d,ny=dy/d;
    const radius=body.radius+hit.radius;
    x=hit.x+nx*radius;
    y=hit.y+ny*radius;
    if(!body.contacts.has(hit)){
      body.contacts.add(hit);
      hit.contacts.add(body);
      impact(hit.x+nx*hit.radius,hit.y+ny*hit.radius,body.ice||hit.ice||'#ffc278');
      const kick=Math.min(210,24+.38*(body.speed()+hit.speed()));
      body.rebound(nx,ny,kick);
      hit.rebound(-nx,-ny,kick);
    }
  }
  body.x=x;body.y=y;
}
function traveler(label,kind,desktop,mobile,drift,ice){
  const el=document.createElement('button');
  el.className='traveler '+kind;
  el.title=label+' · Перетащите или двигайте стрелками';
  el.setAttribute('aria-label',el.title);
  if(ice)el.style.setProperty('--ice',ice);
  else el.append(rockSurface(Number(kind.includes('lower'))));
  space.after(el);
  const body={ice,contacts:new Set()};
  bodies.push(body);
  const cruise=Math.hypot(...drift);
  let x,y,vx=0,vy=0,grab,last=0,boost=0;
  let w,h,pad,top,trailLength;
  const trail=[];
  const canvas=ice && document.createElement('canvas');
  const ctx=canvas && canvas.getContext('2d');
  if(canvas)el.append(canvas);

  function resize(){
    const initial=narrow.matches?mobile:desktop;
    const rx=w?x/w:initial[0],ry=h?y/h:initial[1];
    w=space.clientWidth;
    h=space.clientHeight;
    pad=el.offsetWidth/2;
    top=header.offsetHeight+pad;
    trailLength=Math.max(95,Math.min(245,w*.12));
    if(canvas){
      const size=Math.ceil(trailLength*2+8);
      canvas.width=canvas.height=size*2;
      canvas.style.width=canvas.style.height=size+'px';
      ctx.setTransform(2,0,0,2,size,size);
    }
    body.radius=ice?4:pad*.74;
    place(rx*w,ry*h,true);
    trail.length=0;
    drawTail();
  }
  function place(px,py,reset=false){
    x=Math.max(pad,Math.min(w-pad,px));
    y=Math.max(top,Math.min(h-pad,py));
    checkContact(body,x,y,reset);
    x=body.x=Math.max(pad,Math.min(w-pad,body.x));
    y=body.y=Math.max(top,Math.min(h-pad,body.y));
    el.style.left=x+'px';
    el.style.top=y+'px';
  }
  // Each segment follows the previous one, preserving the curve through turns.
  function drawTail(){
    if(!ctx)return;
    const gap=trailLength/56;
    ctx.clearRect(-trailLength-4,-trailLength-4,2*trailLength+8,2*trailLength+8);
    let ax=x,ay=y;
    ctx.lineCap='round';
    for(let i=0;i<56;i++){
      const point=trail[i]??={x:ax-gap*drift[0]/cruise,y:ay-gap*drift[1]/cruise};
      const dx=point.x-ax,dy=point.y-ay;
      const distance=Math.hypot(dx,dy);
      if(distance>gap){
        point.x=ax+dx*gap/distance;
        point.y=ay+dy*gap/distance;
      }
      const fade=1-i/56;
      ctx.beginPath();
      ctx.moveTo(ax-x,ay-y);
      ctx.lineTo(point.x-x,point.y-y);
      ctx.strokeStyle=ice;
      ctx.globalAlpha=fade*.14;
      ctx.lineWidth=4+8*(1-fade);
      ctx.stroke();
      ctx.globalAlpha=fade*.92;
      ctx.lineWidth=1.1+fade;
      ctx.stroke();
      ax=point.x;ay=point.y;
    }
  }
  resize();
  new ResizeObserver(resize).observe(space);

  let flight;
  body.speed=()=>grab?Math.hypot(grab.dx,grab.dy):Math.hypot(vx,vy);
  body.rebound=(nx,ny,kick)=>{
    // Сохраняем касательную скорость, меняем направление вдоль нормали.
    const normal=vx*nx+vy*ny;
    const impulse=Math.max(kick,Math.abs(normal)*.86)-normal;
    vx+=nx*impulse;
    vy+=ny*impulse;
    if(grab){
      body.hitTime=performance.now();
      grab.rebound=[vx,vy];
      return;
    }
    cancelAnimationFrame(flight);
    last=performance.now();
    flight=requestAnimationFrame(fly);
  };
  function fly(now){
    flight=0;
    const dt=Math.min(.05,(now-last)/1000);
    last=now;
    if(grab || (!vx && !vy))return;
    if(scrollY<h && !document.hidden){
      const px=x+vx*dt,py=y+vy*dt;
      if(px<pad || px>w-pad)vx=-vx;
      if(py<top || py>h-pad)vy=-vy;
      place(px,py);
      drawTail();
      // A hard throw settles into a faster cruise, never to a stop.
      const speed=Math.hypot(vx,vy);
      const ratio=1+(cruise+boost-speed)*(1-Math.exp(-dt*.82))/speed;
      vx*=ratio;
      vy*=ratio;
    }
    if(!flight)flight=requestAnimationFrame(fly);
  }
  function launch(dx,dy){
    cancelAnimationFrame(flight);
    const strength=Math.hypot(dx,dy);
    if(strength<1)return;
    boost=Math.min(104,strength*.049);
    const speed=Math.min(530,24+strength*.23);
    vx=dx/strength*speed;
    vy=dy/strength*speed;
    last=performance.now();
    flight=requestAnimationFrame(fly);
  }
  if(!still){
    [vx,vy]=drift;
    last=performance.now();
    flight=requestAnimationFrame(fly);
  }
  el.onpointerdown=e=>{
    if(grab || e.button!==0)return;
    el.setPointerCapture(e.pointerId);
    grab={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,dx:0,dy:0};
  };
  el.onpointermove=e=>{
    if(grab?.id!==e.pointerId)return;
    const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
    if(!dx && !dy)return;
    const dt=Math.max(4,e.timeStamp-grab.time);
    const weight=1-Math.exp(-dt/55);
    grab.dx+=(dx*1000/dt-grab.dx)*weight;
    grab.dy+=(dy*1000/dt-grab.dy)*weight;
    grab.x=e.clientX;
    grab.y=e.clientY;
    grab.time=e.timeStamp;
    place(x+dx,y+dy);
    drawTail();
  };
  el.onpointerup=e=>{
    if(grab?.id!==e.pointerId)return;
    const decay=Math.exp(-Math.max(0,e.timeStamp-grab.time-32)/75);
    const {dx,dy,rebound}=grab;
    grab=null;
    if(rebound && e.timeStamp-body.hitTime<120){
      [vx,vy]=rebound;
      cancelAnimationFrame(flight);
      last=performance.now();
      flight=requestAnimationFrame(fly);
      return;
    }
    vx=vy=0;
    launch(dx*decay,dy*decay);
  };
  el.onlostpointercapture=()=>{if(grab){grab=null;vx=vy=0}};
  el.onkeydown=e=>{
    const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(!step)return;
    e.preventDefault();
    vx=vy=0;
    place(x+step[0]*14,y+step[1]*14);
    drawTail();
  };
}
traveler('Золотая комета','comet',[.475,.246],[.22,.52],[-26,11],'#ffcf81');
traveler('Голубая комета','comet',[.185,.184],[.65,.855],[20,-8],'#91caff');
traveler('Метеорит','rock',[.745,.176],[.856,.483],[9,6]);
traveler('Астероид','rock lower',[.477,.838],[.125,.855],[-12,-5]);

// Тарифы. Общая группа и объекты имеют независимые трансформации.
function planScene(T,card,index){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  const view=renderer.domElement;
  view.className='orbit-view';
  const scene=new T.Scene(),root=new T.Group();
  scene.add(root,new T.AmbientLight(0x9caaff,.55));
  const sun=new T.DirectionalLight(0xffefd9,3.3);
  sun.position.set(-4,5,3);
  scene.add(sun);
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,100);
  camera.position.z=10;
  const objects=[root],names=['Вся сцена'];
  function part(name){
    const group=new T.Group();
    root.add(group);objects.push(group);names.push(name);
    return group;
  }
  function mesh(parent,geometry,material){
    const body=new T.Mesh(geometry,material);
    parent.add(body);
    return body;
  }
  function texture(paint){
    const c=document.createElement('canvas');
    c.width=512;c.height=256;
    paint(c.getContext('2d'));
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;
    return map;
  }
  const motion=[];
  const velocity=new T.Vector2();
  const path=[];
  let drawTrail;
  if(index===0){
    const ice=part('Лёд'),tail=part('Хвост');
    const crystal=mesh(ice,new T.IcosahedronGeometry(.19,1),new T.MeshStandardMaterial({color:0xb6efff,flatShading:true,emissive:0x207fc4,roughness:.28}));
    crystal.scale.set(1.16,.9,1);
    motion.push(t=>crystal.rotation.set(t*.26,t*.38,0));
    const trailMap=texture(()=>{});
    const c=trailMap.image.getContext('2d');
    const sheet=mesh(scene,new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:trailMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    sheet.position.z=-5;
    drawTrail=()=>{
      sheet.scale.x=camera.right;
      const p=ice.getWorldPosition(new T.Vector3());
      const gap=.022;
      if(!path.length){
        for(let i=0;i<60;i++)path.push({x:p.x+i*gap*.86,y:p.y+i*gap*.5});
      }
      const dx=p.x-path[0].x,dy=p.y-path[0].y;
      const count=Math.floor(Math.hypot(dx,dy)/gap);
      const start=path[0];
      for(let i=1;i<=count;i++)path.unshift({x:start.x+dx*i/count,y:start.y+dy*i/count});
      path.length=60;
      c.setTransform(1,0,0,1,0,0);
      c.clearRect(0,0,512,256);
      c.setTransform(256/camera.right,0,0,-128,256,128);
      c.lineCap='round';
      const bend=tail.rotation.x+tail.rotation.y;
      let x=p.x,y=p.y;
      for(let i=1;i<60;i++){
        const f=i/60,a=bend*f;
        const before=path[Math.max(0,i-4)],after=path[Math.min(59,i+4)];
        const length=tail.scale.x*root.scale.x;
        const u=((before.x+2*path[i].x+after.x)/4-p.x)*length;
        const v=((before.y+2*path[i].y+after.y)/4-p.y)*length;
        const nx=T.MathUtils.clamp(p.x+u*Math.cos(a)-v*Math.sin(a)+tail.position.x*f,-camera.right+.09,camera.right-.09);
        const ny=T.MathUtils.clamp(p.y+u*Math.sin(a)+v*Math.cos(a)+tail.position.y*f,-.91,.91);
        c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);
        for(const [width,color] of [[.17,'#307fff'],[.076,'#65ceff'],[.035,'#e1fcff']]){
          c.globalAlpha=(1-f)**1.5*(width>.1?.26:.86);
          c.strokeStyle=color;c.lineWidth=width*(1-.82*f);c.stroke();
        }
        x=nx;y=ny;
      }
      c.globalAlpha=1;
      glow(c,p.x,p.y,.39,'74,191,255',.82);
      trailMap.needsUpdate=true;
    };
    root.position.set(-.42,-.19,0);
  }else{
    const saturn=index===2;
    const globe=part(saturn?'Сатурн':'Планета');
    const radius=saturn?.51:.62;
    const map=texture(c=>{
      for(let y=0;y<256;y++){
        const band=Math.sin(y*.19)+.6*Math.cos(y*.51)+random()*.65;
        c.fillStyle=saturn?'hsl('+(27+band*6)+' 65% '+(61+band*10)+'%)':'hsl('+(211+band*6)+' 75% '+(38+band*6)+'%)';
        c.fillRect(0,y,512,1);
      }
      for(let i=0;i<8000;i++){
        const x=random()*512,y=random()*256;
        c.fillStyle=saturn?'#fff5cd14':'#aeffff29';
        c.fillRect(x,y+Math.sin(x*.038+y*.042)*6,random()*13,random()*1.8);
      }
    });
    const sphere=mesh(globe,new T.SphereGeometry(radius,64,48),new T.MeshStandardMaterial({map,roughness:.85}));
    sphere.rotation.z=.32;
    const halo=texture(c=>{
      c.scale(2,1);glow(c,128,128,128,saturn?'255,163,71':'69,169,255',1);
    });
    const aura=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
    aura.scale.setScalar(radius*3.18);aura.position.z=-.1;globe.add(aura);
    motion.push(t=>sphere.rotation.y=t*.24);
    if(saturn){
      const rings=part('Кольца');
      const tilt=new T.Group();rings.add(tilt);tilt.rotation.order='ZXY';tilt.rotation.x=1.27;tilt.rotation.z=.39;
      for(let i=0;i<64;i++){
        if(i>39&&i<44)continue;
        const r=.66+i*.008;
        mesh(tilt,new T.RingGeometry(r,r+.008,100),new T.MeshBasicMaterial({color:i<38?0xffdcad:0xd9c8ff,transparent:true,opacity:.26+random()*.62,side:T.DoubleSide}));
      }
    }else{
      const moon=part('Спутник');
      const satellite=mesh(moon,new T.SphereGeometry(.115,32,24),new T.MeshStandardMaterial({map:texture(c=>{c.fillStyle="#eceaf6";c.fillRect(0,0,512,256);c.fillStyle="#58557066";for(let i=0;i<180;i++){c.beginPath();c.arc(random()*512,random()*256,random()*19,0,tau);c.fill()}}),roughness:1}));
      motion.push(t=>satellite.position.set(.92*Math.cos(t*.45),.28*Math.sin(t*.45+.7),.87*Math.sin(t*.45)));
    }
  }
  const tools=document.createElement('div');
  tools.className='orbit-tools';
  tools.innerHTML='<select aria-label="Что изменить">'+names.map(n=>'<option>'+n+'</option>').join('')+'</select><button title="Переключить на вращение" aria-pressed="false">Двигать</button><button title="Отдалить">−</button><button title="Приблизить">+</button><button title="Сбросить сцену">↺</button>';
  card.prepend(view);
  card.querySelector('ul').before(tools);
  const select=tools.querySelector('select');
  const [mode,out,plus,reset]=tools.querySelectorAll('button');
  const chosen=()=>objects[select.selectedIndex];
  let rotate=false,drag;
  mode.onclick=()=>{
    rotate=!rotate;
    mode.textContent=rotate?'Вращать':'Двигать';
    mode.title=rotate?'Переключить на перемещение':'Переключить на вращение';
    mode.setAttribute('aria-pressed',rotate);
  };
  // Проекция сферы и внешнего края колец на плоскость камеры.
  function bounds(group){
    const rings=index===2 && group===objects[2];
    const body=group.children[0];
    const center=body.getWorldPosition(new T.Vector3());
    const m=body.matrixWorld.elements;
    const r=index===0?.225:group===objects[1]?(index===1?.62:.51):.115;
    const radius=r*group.scale.x*root.scale.x;
    const rx=rings?1.172*Math.hypot(m[0],m[4]):radius;
    const ry=rings?1.172*Math.hypot(m[1],m[5]):radius;
    return {group,center,rx,ry};
  }
  function constrain(){
    const w=camera.right-.055,h=.89;
    const parts=index===0?[objects[1]]:objects.slice(1);
    for(const group of parts){
      const {rx,ry}=bounds(group);
      const fit=Math.min(1,w/rx,h/ry);
      if(fit<1)group.scale.multiplyScalar(fit);
    }
    const boxes=parts.map(bounds);
    for(const axis of ['x','y']){
      const edge=axis==='x'?w:h;
      const ranges=boxes.map(({center,rx,ry})=>{
        const room=Math.max(0,edge-(axis==='x'?rx:ry));
        return [-room-center[axis],room-center[axis]];
      });
      const lo=Math.max(...ranges.map(r=>r[0])),hi=Math.min(...ranges.map(r=>r[1]));
      if((index===0||chosen()===root)&&lo<=hi){
        root.position[axis]+=T.MathUtils.clamp(0,lo,hi);
        if(index===0 && (lo>0||hi<0)) velocity[axis]=Math.abs(velocity[axis])*(lo>0?1:-1);
      }else{
        boxes.forEach(({group},i)=>{
          const correction=T.MathUtils.clamp(0,...ranges[i]);
          if(!correction)return;
          const delta=new T.Vector3();
          delta[axis]=correction;
          group.position.add(delta.applyQuaternion(root.quaternion.clone().invert()).divideScalar(root.scale.x));
        });
      }
    }
  }
  function scale(factor){
    const group=chosen();
    group.scale.setScalar(Math.max(.4,Math.min(3,group.scale.x*factor)));
  }
  out.onclick=()=>scale(1/1.2);
  plus.onclick=()=>scale(1.2);
  reset.onclick=()=>{
    objects.forEach(g=>{g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(1)});
    select.selectedIndex=0;
    velocity.set(0,0);path.length=0;
    if(index===0)root.position.set(-.42,-.19,0);
  };
  view.title=index===0?'Бросьте комету мышью или пальцем. Нажмите, чтобы остановить.':'Выберите объект и режим под сценой. Масштаб — кнопками − и +';
  view.onpointerdown=e=>{
    view.setPointerCapture(e.pointerId);
    velocity.set(0,0);
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,speed:new T.Vector2()};
  };
  view.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    const group=chosen();
    if(rotate||e.shiftKey){
      group.rotation.y+=dx*.02;
      group.rotation.x+=dy*.02;
    }else{
      const delta=new T.Vector3(dx,-dy,0).multiplyScalar(2/view.clientHeight);
      if(index===0 && group!==objects[2]){
        const dt=Math.max(5,e.timeStamp-drag.time);
        drag.speed.lerp(new T.Vector2(delta.x,delta.y).multiplyScalar(1000/dt),1-Math.exp(-dt/48));
        drag.time=e.timeStamp;
      }
      const parent=group.parent;
      group.position.add(delta.applyQuaternion(parent.getWorldQuaternion(new T.Quaternion()).invert()).divide(parent.getWorldScale(new T.Vector3())));
    }
    if(index===0 && group===objects[2]){
      group.position.x=T.MathUtils.clamp(group.position.x,-1,1);
      group.position.y=T.MathUtils.clamp(group.position.y,-1,1);
    }
    constrain();
    drag.x=e.clientX;drag.y=e.clientY;
  };
  view.onpointerup=e=>{
    if(index===0 && drag?.id===e.pointerId){
      velocity.copy(drag.speed).multiplyScalar(.38*Math.exp(-Math.max(0,e.timeStamp-drag.time-35)/75));
      if(velocity.length()<.08)velocity.set(0,0);
      else velocity.clampLength(.42,3.8);
    }
    drag=null;
  };
  view.onlostpointercapture=()=>drag=null;
  new ResizeObserver(()=>{
    const w=view.clientWidth,h=view.clientHeight;
    camera.right=w/h;camera.left=-w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w*2,h*2,false);
  }).observe(view);
  let frame,last=-100;
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(now-last<33)return;
    const dt=Math.min(.06,(now-last)/1000);
    last=now;
    if(index===0 && !drag){
      root.position.x+=velocity.x*dt;
      root.position.y+=velocity.y*dt;
    }
    motion.forEach(update=>update(still?0:now/1000));
    constrain();
    drawTrail?.();
    renderer.render(scene,camera);
  }
  new IntersectionObserver(([entry])=>{
    cancelAnimationFrame(frame);
    if(entry.isIntersecting)frame=requestAnimationFrame(tick);
  }).observe(view);
}
import('three').then(T=>{
  if(document.createElement('canvas').getContext('webgl2'))
    $$('.plans article').forEach((card,i)=>planScene(T,card,i));
}).catch(()=>{});

