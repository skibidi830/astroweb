(()=>{
const flavors=[
 ['Клубника и Мята','КЛУБНИКА','#C81D4E','#8A1134','#ed416a',[0,2,1,2,0]],
 ['Дикая Черника','ЧЕРНИКА','#4A2574','#2B124C','#8152ad',[6,2,3,2,3]],
 ['Манго и Маракуйя','МАНГО','#E87A1E','#B55209','#ffa940',[4,2,7,2,4]],
 ['Фисташка и Матча','ФИСТАШКА','#2D6A4F','#1B4332','#62996b',[5,8,5,2,5]]
]
window.product=(i,id)=>{
 const [name,,color]=flavors[i]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 540" role="img" aria-label="${name}">
 <defs><linearGradient id="shine${id}"><stop stop-color="#fff" stop-opacity=".05"/><stop offset=".23" stop-color="#fff" stop-opacity=".26"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <path id="curve${id}" d="M75 332 Q250 366 425 332"/></defs>
 ${i===0?'<image href="jar.png" width="500" height="540" preserveAspectRatio="none"/>':`<svg x="57" width="386" height="540" viewBox="${(i-1)*591.33} 0 591.33 887" preserveAspectRatio="none" overflow="hidden"><image href="others.png" width="1774" height="887"/></svg>`}
 <g fill="${color}" color="${color}" font-family="Arial,sans-serif" text-anchor="middle" font-weight="bold">
 <use href="#berry" x="228" y="266" width="44" height="43"/>
 <text font-size="56" stroke="currentColor" stroke-width="2" letter-spacing="-3"><textPath href="#curve${id}" startOffset="50%">BERRYLAB</textPath></text>
 <text x="250" y="378" font-size="18" letter-spacing="1">${name.toUpperCase()}</text>
 <text x="250" y="402" font-size="12" letter-spacing="2">${i>1?"СМУЗИ-БОУЛ":"ГРЕЧЕСКИЙ ЙОГУРТ"} · 250 Г</text></g>
 <path d="M83 250 Q250 281 417 250V400Q250 443 83 400Z" fill="url(#shine${id})"/>
 </svg>`
}
const hero=document.querySelector('#hero'), scene=document.querySelector('#scene'), tracks=hero.querySelector('.tracks')
const positions=[[22,58,10,-32],[30,18,6,6],[76,54,10,76],[67,68,6,-65],[82,18,5,103]]
flavors.forEach(([name,word,mid,dark,light,fruit],i)=>{
 scene.insertAdjacentHTML('beforeend',`<div class="slide" style="--mid:${mid};--dark:${dark};--light:${light}">
 <div class="glow"></div>
 <svg class="word" viewBox="0 0 1400 230" preserveAspectRatio="none"><text x="700" y="214" font-family="Arial,sans-serif" font-weight="1000" font-size="280" letter-spacing="1" text-anchor="middle" textLength="1350" lengthAdjust="spacingAndGlyphs" stroke="currentColor" stroke-width="2">${word}</text></svg>
 <div class="jar">${product(i,'hero'+i)}</div>
 ${positions.map(([x,y,s,r],j)=>`<div class="fruit" style="--x:${x}%;--y:${y}%;--s:${s}vw;--r:${r}deg;--delay:-${j}s;--d:${[1,-.8,1.3,-1.2,.7][j]};--pos:${fruit[j]%3*50}% ${Math.floor(fruit[j]/3)*50}%"><div></div></div>`).join('')}</div>`)
 const dot=document.createElement('button')
 dot.ariaLabel=name
 dot.onclick=()=>show(i)
 tracks.append(dot)
})
let current=0
function show(n){
 current=(n+4)%4
 hero.style.setProperty('--tone',flavors[current][3])
 hero.querySelector('h1').textContent=flavors[current][0]
 hero.querySelector('.pages strong').textContent='0'+(current+1)
 flavors.forEach((_,i)=>{
 scene.children[i].classList.toggle('active',i===current)
 tracks.children[i].classList.toggle('on',i===current)
 tracks.children[i].setAttribute('aria-pressed',String(i===current))
 })
}
show(0)
hero.querySelector('.prev').onclick=()=>show(current-1)
hero.querySelector('.next').onclick=()=>show(current+1)
hero.querySelector('#buy').onclick=()=>addItem(flavors[current][0],290)
const nav=hero.querySelector('nav'),menu=hero.querySelector('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
document.addEventListener('keydown',e=>{
 if(scrollY>5||document.querySelector('dialog[open]'))return
 if(e.key==='ArrowRight')show(current+1)
 if(e.key==='ArrowLeft')show(current-1)
})
let last=0,locked=0,sum=0
hero.addEventListener('wheel',e=>{
 if(e.ctrlKey||scrollY>2||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 const now=performance.now(),dir=Math.sign(e.deltaY)
 const inertia=locked&&now-last<125&&now<locked+380
 last=now
 if(now<locked||inertia){e.preventDefault();return}
 locked=0
 if(current+dir<0||current+dir>3)return
 e.preventDefault()
 sum+=e.deltaY*(e.deltaMode?35:1)
 if(Math.abs(sum)>=32){show(current+dir);sum=0;locked=now+720}
},{passive:false})
let start
hero.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
hero.addEventListener('touchend',e=>{
 if(!start)return
 const dx=start.clientX-e.changedTouches[0].clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))show(current+Math.sign(dx))
 start=null
})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 hero.onpointermove=e=>{
 if(e.pointerType!=='mouse')return
 scene.children[current].style.setProperty('--mx',(e.clientX/innerWidth-.5)*36+'px')
 scene.children[current].style.setProperty('--my',(e.clientY/innerHeight-.5)*32+'px')
 }
}
})()


