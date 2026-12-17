const $ = selector => document.querySelector(selector);
const money = n => n.toLocaleString('ru-RU')+' ₽';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const flowers = [
 ['Георгин','Кафе о Лэ',4900,'#E89EB0','Шёлковые лепестки в оттенках розовой пудры и сливочного кофе. Нежность, раскрывающаяся слой за слоем.','Голландия',14],
 ['Пионовидная роза','Джульетта',6500,'#F2B89B','Абрикосовое сердце в облаке кремовых лепестков. Тёплый свет летнего утра в каждом бутоне.','Англия',10],
 ['Ранункулюс','Клуни Ханой',5400,'#E58CA8','Тончайшие лепестки собраны в плотную розетку. Оттенки малины постепенно тают в розовой дымке.','Италия',12],
 ['Французская','Гортензия',7200,'#C3B5E8','Пышное облако мелких соцветий, словно сотканное из прохлады рассвета и тихого лавандового света.','Франция',10]
];
let current=0;
function art(i,large=false){
 const color=flowers[i][3];
 const picture=`<svg viewBox="${i%2*627} ${Math.floor(i/2)*627} 627 627" width="627" height="627" overflow="hidden"><image href="flowers.png" width="1254" height="1254"/></svg>`;
 if(!large)return `<svg class="art" viewBox="0 0 627 627" aria-hidden="true">${picture}</svg>`;
 return `<svg class="art" viewBox="0 0 740 740" aria-hidden="true">
 <defs>
 <radialGradient id="shade"><stop stop-color="#90405d" stop-opacity=".24"/><stop offset="1" stop-color="#b07988" stop-opacity="0"/></radialGradient>
 <linearGradient id="silk" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset=".46" stop-color="${color}"/><stop offset=".8" stop-color="#fff4f5"/><stop offset="1" stop-color="${color}"/></linearGradient>
 <path id="petal" fill="url(#silk)" d="M0 0Q-10 -25 12 -46C28 -64 63 -66 66 -55C40 -52 47 -8 0 0"/>
 <path id="star" fill="${color}" d="M0 -18Q1 0 13 0Q1 1 0 18Q-1 1 -13 0Q-1 -1 0 -18"/>
 </defs>
 <circle cx="370" cy="359" r="345" stroke="${color}" opacity=".49" stroke-width="1"/>
 <ellipse cx="371" cy="706" rx="206" ry="27" fill="url(#shade)"/>
 <g style="mix-blend-mode:multiply" transform="translate(57 45)">${picture}</g>
 <use href="#petal" transform="translate(75 116) rotate(-60) scale(.8)"/>
 <use href="#petal" transform="translate(645 615) rotate(74) scale(1.05)"/>
 <use href="#petal" transform="translate(105 639) rotate(207) scale(.57)"/>
 <use href="#star" x="588" y="92"/><use href="#star" x="40" y="460"/>
 </svg>`;
}
function reveal(node){
 if(!reduced.matches)node.animate([{opacity:.35,transform:'scale(.94) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
}
function slide(n){
 current=(n+4)%4;
 const [a,b,price,color,desc,origin,days]=flowers[current];
 $('h1').innerHTML=`${a} <span>${b}</span>`;
 $('h1').className=current?'long':'';
 $('#verse').textContent=desc;
 $('#origin').textContent=origin;
 $('#life').textContent='до '+days+' дней';
 $('#bloom').innerHTML=art(current,true);
 reveal($('#bloom svg'));
 $('#order').innerHTML=`<svg><use href="#bag"/></svg>Заказать букет — ${money(price)}`;
 $('#order').onclick=()=>addItem(a+' '+b,price,'Авторская коллекция');
 $('.counter span').textContent='0'+(current+1);
 $('#previews').innerHTML=[1,2].map(step=>{
 const i=(current+step)%4;
 return `<button class="preview" data-index="${i}">${art(i)}<span>${flowers[i][0]}<br>${flowers[i][1]}</span></button>`;
 }).join('');
 document.querySelectorAll('#dots button').forEach((el,i)=>el.setAttribute('aria-current',i===current));
}
$('#dots').innerHTML=flowers.map(([a,b],i)=>`<button aria-label="${a} ${b}" data-index="${i}"></button>`).join('');
$('.hero').onclick=e=>{
 const btn=e.target.closest('[data-index]');
 if(btn)slide(+btn.dataset.index);
};
$('.pager>button').onclick=()=>slide(current-1);
$('.pager>button:last-child').onclick=()=>slide(current+1);
slide(0);
let lock=0;
window.addEventListener('wheel',e=>{
 if(scrollY>1||innerWidth<=920||e.ctrlKey||$('dialog[open]')||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
 const dir=Math.sign(e.deltaY);
 if(performance.now()<lock){e.preventDefault();return}
 if(current+dir<0||current+dir>3)return;
 e.preventDefault();
 slide(current+dir);
 lock=performance.now()+620;
},{passive:false});
function tilt(area,el,card=false){
 let frame;
 area.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{
 const r=area.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.transform=`perspective(1050px) rotateX(${(0.5-y)*12}deg) rotateY(${(x-.5)*14}deg)`;
 if(card){el.style.setProperty('--x',x*100+'%');el.style.setProperty('--y',y*100+'%')}
 });
 });
 area.onpointerleave=()=>{cancelAnimationFrame(frame);el.style.transform='';el.style.removeProperty('--x')};
}
tilt($('.stage'),$('#bloom'));
tilt($('#live'),$('#live'));
const products=[
 ['Нежность Прованса',4500,'Гортензии, ранункулюсы, розы и тюльпаны',0,0],
 ['Розовый Шёлк',6800,'Пионовидные розы, ранункулюсы и георгины',1,1],
 ['Утренний Капучино',5900,'Георгины, розы и ранункулюсы',1,0],
 ['Белое Облако',8200,'Розы, гортензии, ранункулюсы и тюльпаны',2,2],
 ['Пионовый Рассвет',7400,'Пионовидные розы, георгины, тюльпаны и ранункулюсы',2,0],
 ['Гранд-Букет Lumière',14500,'Розы, гортензии, георгины и ранункулюсы',3,2]
];
const counts=[15,25,35,51],sizes=['S','M','L','XL'];
products.forEach(([name,price,composition,s,w],i)=>{
 const el=document.createElement('article');
 el.className='product';
 const info=`${composition} · ${sizes[s]} · ${counts[s]} шт.`;
 el.innerHTML=bouquet(0,'#e89eb0',counts[s],w,i+1)+`<h3>${name}</h3><p>${info}</p><button class="primary">В корзину — ${money(price)}</button>`;
 el.querySelector('button').onclick=()=>addItem(name,price,info);
 $('#products').append(el);
 tilt(el,el,true);
});
const colors=['#e89eb0','#f2b89b','#fff7e6','#c3b5e8'];
const groups=[
 ['Основные цветы',['Пионовидные розы','Георгины','Ранункулюсы','Французские тюльпаны','Гортензии']],
 ['Палитра',['Пудровый розовый','Нежный персик','Молочный белый','Лавандовый рассвет']],
 ['Размер',counts.map((n,i)=>sizes[i]+' — '+n+(n===51?' бутон':' бутонов'))],
 ['Упаковка',['Матовая пудровая калька','Шёлковая лента без упаковки','Премиальная шляпная коробка']]
];
const selection=[0,0,0,0];
$('#options').innerHTML=groups.map(([label,choices],g)=>`<h3>${label}</h3>`+choices.map((name,i)=>`<button data-group="${g}" data-choice="${i}">${g===1?`<i style="background:${colors[i]}"></i>`:''}${name}</button>`).join('')).join('');
function update(){
 const [type,c,s,w]=selection,card=$('#card').checked;
 document.querySelectorAll('#options button').forEach(b=>b.setAttribute('aria-pressed',selection[b.dataset.group]===+b.dataset.choice));
 $('#live').innerHTML=bouquet(type,colors[c],counts[s],w);
 reveal($('#live svg'));
 $('#note').hidden=!card;
 const price=[320,280,300,240,390][type]*counts[s]+[450,200,1250][w]+(card?250:0);
 $('#total').textContent=money(price);
 $('#custom').onclick=()=>addItem('Мой букет',price,groups.map((g,i)=>g[1][selection[i]]).join(' · ')+(card?' · Открытка «'+$('#note').value+'»':''));
}
$('#options').onclick=e=>{
 const button=e.target.closest('button');
 if(button){selection[button.dataset.group]=+button.dataset.choice;update()}
};
$('#card').onchange=update;
update();
for(const selector of ['.brand','.contacts'])$('footer .bar').append($(selector).cloneNode(true));
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('header').classList.toggle('show'));
$('nav').onclick=()=>{if($('header').classList.contains('show'))$('#menu').click()};



