(function(){
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const pad=n=>String(n).padStart(3,"0"),foto=n=>`media/fotos/${pad(n)}.jpg`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const parr=t=>t.split(/\n+/).map(p=>`<p>${esc(p)}</p>`).join("");

/* girasol SVG propio */
function girasol(n){
  let p="";for(let i=0;i<16;i++)p+=`<ellipse cx="50" cy="17" rx="8" ry="17" transform="rotate(${i*22.5} 50 50)" fill="${i%2?'#ffd23f':'#f7b500'}"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${p}<circle cx="50" cy="50" r="22" fill="#7a4310"/><circle cx="50" cy="50" r="15" fill="#5a2d08"/></svg>`;
}

/* ---- contenido ---- */
$("#p-img").src=foto(CONFIG.portada);
/* girasoles decorativos en las esquinas de cada página */
$$(".hoja").forEach((h,i)=>{[["left","top"],["right","bottom"]].forEach(([x,y],k)=>{const d=document.createElement("div");d.className="deco "+(k?"d2":"d1");
  d.style.cssText=`${x}:14px;${y}:${k?"70px":"58px"};transform:rotate(${(i*31+k*47)%50-25}deg)`;d.innerHTML=girasol();h.appendChild(d);});});
const capH=c=>`<article class="cap"><div class="foto"><img src="${foto(c.foto)}" alt="" loading="lazy"></div><div class="txt"><div class="fecha">${esc(c.fecha)}</div><h3>${esc(c.titulo)}</h3>${parr(c.texto)}</div></article>`;
$("#caps-a").innerHTML=CAPITULOS.slice(0,2).map(capH).join("");$("#caps-b").innerHTML=CAPITULOS.slice(2).map(capH).join("");
$("#polas").innerHTML=ALBUM.map((a,i)=>`<button class="pola" data-i="${i}"><img src="${foto(a[0])}" alt="" loading="lazy"><span>${esc(a[1])}</span></button>`).join("");
$("#cine").innerHTML=VIDEOS.map((v,i)=>`<button class="vbtn vid" data-i="${i}"><img src="media/posters/${v.f}.jpg" alt="" loading="lazy"><span class="play">▶</span><span class="vid-t">${esc(v.t)}</span></button>`).join("");
$("#grid-j").innerHTML=RAZONES.slice(0,22).map((r,i)=>`<button class="gj" data-i="${i}">${girasol()}<b>${i+1}</b></button>`).join("");
$("#c-para").textContent=CARTA.para;$("#c-texto").innerHTML=parr(CARTA.texto);$("#c-frase").textContent=CARTA.frase;$("#c-firma").textContent=CARTA.firma;
/* stickers tuyos: solo se muestran si el archivo existe */
[["pareja","#stk-a"]].forEach(([k,sel])=>{
  const el=$(sel);if(!el)return;const im=new Image();im.onload=()=>{el.appendChild(im)};im.onerror=()=>el.remove();im.alt="";im.src=STICKERS[k];});

/* ---- pastel ---- */
let encendidas=22;
$("#velas").innerHTML=Array.from({length:22},(_,i)=>`<button class="vela" aria-label="Apagar velita ${i+1}"></button>`).join("");
$("#velas").addEventListener("click",e=>{const v=e.target.closest(".vela");if(!v||v.classList.contains("off"))return;
  v.classList.add("off");encendidas--;
  $("#pa-cont").textContent=encendidas>0?`${encendidas} velita${encendidas!==1?"s":""} encendida${encendidas!==1?"s":""}`:"¡Todas apagadas! 🎉";
  if(encendidas===0){confeti(200);$("#deseo").classList.remove("oculto");$("#pa-msg").textContent="¡Feliz cumpleaños, mi princesa! 🎂";}});

/* ---- jardin ---- */
let vistas=new Set();
$("#grid-j").addEventListener("click",e=>{const b=e.target.closest(".gj");if(!b)return;const i=+b.dataset.i;
  $("#bur-g").textContent=`#${i+1}`;$("#bur-t").textContent=RAZONES[i];$("#burbuja").classList.remove("oculto");
  b.classList.add("vista");vistas.add(i);$("#j-cont").textContent=`${vistas.size} de 22 descubiertas`;
  if(vistas.size===22)setTimeout(()=>confeti(160),400);});
$("#bur-ok").onclick=()=>$("#burbuja").classList.add("oculto");
$("#burbuja").addEventListener("click",e=>{if(e.target.id==="burbuja")$("#burbuja").classList.add("oculto")});

/* ---- carta ---- */
$("#sobre").onclick=()=>{$("#sobre").classList.add("oculto");$("#carta-ayuda").classList.add("oculto");$("#papel").classList.remove("oculto");confeti(60);};

/* ---- visor ---- */
let vis={lista:[],i:0,tipo:"f"};const V=$("#visor");
function abrir(tipo,i){vis={tipo,i,lista:tipo==="f"?ALBUM:VIDEOS};dib();V.classList.remove("oculto");document.body.style.overflow="hidden";}
function dib(){const c=$("#v-centro"),n=vis.lista.length;
  if(vis.tipo==="f"){const a=vis.lista[vis.i];c.innerHTML=`<img src="${foto(a[0])}" alt="">`;$("#v-titulo").textContent=a[1];}
  else{const v=vis.lista[vis.i];c.innerHTML=`<video src="media/videos/${v.f}.mp4" poster="media/posters/${v.f}.jpg" controls autoplay playsinline></video>`;$("#v-titulo").textContent=v.t;
    if(!musica.paused){musica.dataset.p="1";musica.pause();}}
  $("#v-cont").textContent=`${vis.i+1} / ${n}`;}
function cerrar(){V.classList.add("oculto");$("#v-centro").innerHTML="";document.body.style.overflow="";if(musica.dataset.p){delete musica.dataset.p;musica.play().catch(()=>{});}}
function paso(d){const n=vis.lista.length;vis.i=(vis.i+d+n)%n;dib();}
$("#v-x").onclick=cerrar;$("#v-prev").onclick=()=>paso(-1);$("#v-next").onclick=()=>paso(1);
V.addEventListener("click",e=>{if(e.target===V||e.target.id==="v-centro")cerrar();});
addEventListener("keydown",e=>{if(V.classList.contains("oculto"))return;if(e.key==="Escape")cerrar();if(e.key==="ArrowLeft")paso(-1);if(e.key==="ArrowRight")paso(1);});
let tx=0;V.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});
V.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>60&&e.target.tagName!=="VIDEO")paso(d<0?1:-1);});
$("#polas").addEventListener("click",e=>{const b=e.target.closest(".pola");if(b)abrir("f",+b.dataset.i);});
$("#cine").addEventListener("click",e=>{const b=e.target.closest(".vid");if(b)abrir("v",+b.dataset.i);});

/* ---- musica ---- */
const musica=$("#musica");musica.src=CONFIG.musica;const bm=$("#btn-musica");
const sync=()=>{bm.textContent=musica.paused?"♪":"❚❚"};
bm.onclick=()=>{musica.paused?musica.play().catch(()=>{}):musica.pause();setTimeout(sync,80);};
musica.addEventListener("play",sync);musica.addEventListener("pause",sync);

/* ---- entrada ---- */
const inp=$("#clave");if(!CONFIG.clave)inp.style.display="none";else inp.placeholder=CONFIG.pista;
function entrar(){musica.volume=.7;musica.play().catch(()=>{});document.body.classList.remove("bloqueado");document.body.classList.add("libro-on");
  $("#libro-wrap").classList.remove("oculto");bm.classList.remove("oculto");$("#puerta").classList.add("fuera");setTimeout(()=>$("#puerta").remove(),1000);
  setTimeout(sync,200);arrancar();confeti(35);}
$("#form-clave").addEventListener("submit",e=>{e.preventDefault();
  if(CONFIG.clave&&inp.value.trim()!==CONFIG.clave){$("#msg").textContent="Esa no es, mi amorcito 💗 intenta otra vez";inp.value="";return;}entrar();});
if(location.search.includes("prueba=1"))setTimeout(entrar,50);

/* ---- libro: páginas ---- */
let pag=0;const L=$("#libro"),hojas=$$(".hoja");
$("#puntos").innerHTML=hojas.map((h,i)=>`<button class="punto" data-i="${i}" aria-label="${esc(h.dataset.n)}"></button>`).join("");
const ir=i=>{i=Math.max(0,Math.min(hojas.length-1,i));L.scrollTo({left:i*L.clientWidth,behavior:"smooth"});};
function marca(){const i=Math.round(L.scrollLeft/L.clientWidth);if(i!==pag||true){pag=i;$$(".punto").forEach((p,k)=>p.classList.toggle("on",k===i));$("#prev").disabled=i===0;$("#next").disabled=i===hojas.length-1;}}
L.addEventListener("scroll",()=>{clearTimeout(L._t);L._t=setTimeout(marca,60);marca();},{passive:true});
$("#prev").onclick=()=>ir(pag-1);$("#next").onclick=()=>ir(pag+1);
$("#puntos").addEventListener("click",e=>{const b=e.target.closest(".punto");if(b)ir(+b.dataset.i);});
document.addEventListener("click",e=>{const b=e.target.closest("[data-ir]");if(b)ir(+b.dataset.ir);});
addEventListener("keydown",e=>{if(V.classList.contains("oculto")===false||document.activeElement.tagName==="INPUT")return;if(e.key==="ArrowRight")ir(pag+1);if(e.key==="ArrowLeft")ir(pag-1);});
addEventListener("resize",()=>L.scrollTo({left:pag*L.clientWidth}));
function arrancar(){marca();tic();setInterval(tic,60000);}
function tic(){const ini=new Date(CONFIG.inicio),a=new Date();
  $("#c-dias").textContent=Math.floor((a-ini)/864e5);
  let y=a.getFullYear()-ini.getFullYear(),m=a.getMonth()-ini.getMonth(),d=a.getDate()-ini.getDate();
  if(d<0){m--;d+=new Date(a.getFullYear(),a.getMonth(),0).getDate();}if(m<0){y--;m+=12;}
  $("#c-ymd").textContent=`${y} año${y!==1?"s":""}, ${m} mes${m!==1?"es":""} y ${d} día${d!==1?"s":""} siendo tuyo`;}

/* ---- confeti de corazones, pétalos y girasoles ---- */
const cv=$("#fx"),cx=cv.getContext("2d");let parts=[],corre=false;
function ajusta(){cv.width=innerWidth;cv.height=innerHeight;}addEventListener("resize",ajusta);ajusta();
function confeti(n){const em=["💗","💖","🌻","🌸","✨","💛","🎀"];
  for(let i=0;i<n;i++)parts.push({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.5,vx:Math.random()*2-1,vy:2+Math.random()*3.5,r:Math.random()*6,vr:(Math.random()-.5)*.1,t:em[Math.floor(Math.random()*em.length)],s:16+Math.random()*18});
  if(!corre){corre=true;requestAnimationFrame(loop);}}
function loop(){cx.clearRect(0,0,cv.width,cv.height);
  parts=parts.filter(p=>p.y<cv.height+40);
  for(const p of parts){if(p.g)p.vy+=p.g;p.x+=p.vx+(p.g?0:Math.sin(p.y/40));p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.font=p.s+"px serif";cx.fillText(p.t,-p.s/2,0);cx.restore();}
  if(parts.length)requestAnimationFrame(loop);else{corre=false;cx.clearRect(0,0,cv.width,cv.height);}}
addEventListener("pointerdown",e=>{if(e.target.closest("input,video,.vela,.gj,.pola,.vid"))return;
  for(let i=0;i<5;i++)parts.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5)*3,vy:-2-Math.random()*2,r:0,vr:.05,t:"💗",g:.12,s:14+Math.random()*10});
  if(!corre){corre=true;requestAnimationFrame(loop);}});
})();
